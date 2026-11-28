#!/usr/bin/env python3
"""Derive a native question layout from the already indexed Mathbook source PDFs."""
import argparse
import json
import re
import unicodedata

import fitz

from pathlib import Path
from collections import Counter, defaultdict
import sys

sys.dont_write_bytecode = True
from importlib.util import module_from_spec, spec_from_file_location

ROOT = Path(__file__).resolve().parents[1]
spec = spec_from_file_location("extract_mathbooks", Path(__file__).with_name("extract-mathbooks.py"))
extractor = module_from_spec(spec)
spec.loader.exec_module(extractor)
MARKER = re.compile(r"^\s*([A-D])([.)]\s*|\s+)")
UNSAFE = re.compile(r"[\u0000-\u001f\ue000-\uf8ff\ufffd√]")
WEB = "/mathbook-layout/"

def crop(page, rectangle, name):
    rectangle = rectangle & page.rect
    if rectangle.is_empty or rectangle.width < 2 or rectangle.height < 2:
        return None
    target = ROOT / "public" / "mathbook-layout" / (name + ".webp")
    pixmap = page.get_pixmap(matrix=fitz.Matrix(1.85, 1.85), clip=rectangle, alpha=False, colorspace=fitz.csRGB)
    image = extractor.Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
    image.save(target, "WEBP", quality=87, method=1)
    return WEB + target.name

def page_lines(page):
    for block in page.get_text("rawdict", flags=fitz.TEXTFLAGS_RAWDICT & ~fitz.TEXT_PRESERVE_IMAGES)["blocks"]:
        for line in block.get("lines", []):
            chars = [c for span in line["spans"] for c in span["chars"]]
            if chars:
                yield fitz.Rect(line["bbox"]), "".join(c["c"] for c in chars), chars

def rect_union(rectangles):
    first, *remaining = rectangles
    result = fitz.Rect(first)
    for rect in remaining:
        result |= rect
    return result

def normal(text):
    return unicodedata.normalize("NFC", text).replace("ﬁ", "fi").replace("ﬂ", "fl").strip()

SUPERSCRIPT = dict(zip("0123456789+-=()n", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿ"))
SUBSCRIPT = dict(zip("0123456789+-=()", "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎"))

def native_text(row):
    _, text, chars = row
    if not text.strip() or UNSAFE.search(text):
        return None
    bases = Counter(round(char["origin"][1], 1) for char in chars if not char["c"].isspace())
    baseline = bases.most_common(1)[0][0]
    if all(abs(y - baseline) <= 1.8 for y in bases):
        return normal(text)
    if len(bases) == 2 and sum(bases.values()) >= 4 and bases[baseline] >= sum(bases.values()) * .57:
        result = []
        for char in chars:
            value = char["c"]
            offset = char["origin"][1] - baseline
            if value.isspace() or abs(offset) <= 1.8:
                result.append(value)
            elif 2 <= abs(offset) <= 6.5 and value in (script := SUPERSCRIPT if offset < 0 else SUBSCRIPT):
                result.append(script[value])
            else:
                return None
        return normal("".join(result))
    return None

def group_rows(elements):
    groups = []
    for rect, row in sorted(elements, key=lambda item: (item[0].y0, item[0].x0)):
        if groups and rect.y0 < groups[-1][0].y1 - 1.5:
            groups[-1][0].include_rect(rect)
            groups[-1][1].append(row)
        else:
            groups.append((fitz.Rect(rect), [row]))
    return groups

def in_item(lines, clip):
    return [row for row in lines if clip.x0 <= row[0].x0 < clip.x1 and clip.y0 <= row[0].y0 and row[0].y1 <= clip.y1]

def render_stem(page, item, clip, lines, marks, drawings, pictures):
    # A question occupies one printed column. Options always follow its stem.
    mark_y = min((r.y0 for _, r, _, _ in marks), default=clip.y1)
    stem_rows = [row for row in lines if row[0].y0 < mark_y - 1]
    if marks and stem_rows:
        mark_y = min(mark_y, max(stem_rows[-1][0].y1 + 4, mark_y - 7))
    region = fitz.Rect(clip.x0, clip.y0, clip.x1, mark_y)
    visuals = []
    for drawing in drawings:
        box = fitz.Rect(drawing["rect"])
        if not region.contains(box) or box.width < 2:
            continue
        if box.width > region.width - 9 and box.height < 2:  # Printed section separator
            continue
        if box.height < 1.0:
            box = fitz.Rect(box.x0, box.y0 - 2, box.x1, box.y1 + 2)
        visuals.append(box)
    for graphic in pictures:
        box = fitz.Rect(graphic["bbox"])
        if region.contains(box) and box.width >= 8 and box.height >= 8:
            visuals.append(box)

    rows = group_rows([(row[0], row) for row in stem_rows] + [(rect, None) for rect in visuals])
    blocks = []
    prose = []

    def flush():
        if prose:
            text = re.sub(r"(?<=[a-zA-Z])-\n(?=[a-zA-Z])", "", "\n".join(prose)).replace("\n", " ")
            blocks.append(text)
            prose.clear()

    for index, (rect, contents) in enumerate(rows):
        native = native_text(contents[0]) if len(contents) == 1 and contents[0] is not None else None
        if native:
            prose.append(native)
            continue
        flush()
        padded = fitz.Rect(max(region.x0, rect.x0 - 2), max(region.y0, rect.y0 - 1),
                           min(region.x1, rect.x1 + 2), min(region.y1, rect.y1 + 2))
        path = crop(page, padded, f"{item['id']}-stem-{index}")
        alt = " ".join(normal(row[1]) for row in contents if row is not None)
        if path:
            fragment = {"image": path, "alt": alt or "Diagram for this question"}
            if rect.height >= 55:
                fragment["zoom"] = True
            blocks.append(fragment)
    flush()
    return blocks

def render_choices(page, item, clip, rows, marks, drawings, pictures):
    if not marks:
        return None, None
    starts = sorted(set(round(rect.x0 / 5) * 5 for _, rect, _, _ in marks))
    starts = [x for i, x in enumerate(starts) if i == 0 or x - starts[i - 1] > 26]
    labels = []
    media = {}
    for letter, rect, chars, match in marks:
        column = min(starts, key=lambda start: abs(start - rect.x0))
        next_col = next((start for start in starts if start > column), clip.x1)
        baseline = next(char["origin"][1] for char in chars if not char["c"].isspace())
        following = []
        preceding = []
        for _, other, characters, _ in marks:
            if abs(other.x0 - rect.x0) >= 18:
                continue
            other_base = next(char["origin"][1] for char in characters if not char["c"].isspace())
            if other_base > baseline + 4:
                following.append(other_base)
            elif other_base < baseline - 4:
                preceding.append(other_base)
        first_value = chars[match.end():]
        prefix = [char for char in chars[:match.end()] if not char["c"].isspace()]
        x0 = prefix[-1]["bbox"][2] + .35
        limit_y = min(following) if following else None
        top = min(rect.y0, baseline - min(20, max(10, (baseline - max(preceding)) * .68)) if preceding else baseline - 20)
        bottom = min(clip.y1, max(baseline + 2, limit_y - 17)) if limit_y else clip.y1
        horizontal = fitz.Rect(x0 - 1, max(clip.y0, top), next_col - 3, bottom)
        choice_rows = [row for row in rows if horizontal.x0 <= row[0].x0 and row[0].x0 < horizontal.x1
                       and horizontal.y0 <= (row[0].y0 + row[0].y1) / 2 < horizontal.y1 and row[0].y1 <= horizontal.y1 + 4]
        tail = normal("".join(c["c"] for c in first_value))
        value_rows = [(rect, tail, first_value)] if tail else []
        value_rows.extend(sorted(choice_rows, key=lambda row: row[0].y0))
        vectors = [fitz.Rect(drawing["rect"]) for drawing in drawings if horizontal.contains(fitz.Rect(drawing["rect"]))
                   and drawing["rect"].width >= 2 and drawing["rect"].width < horizontal.width - 8]
        images = [fitz.Rect(image["bbox"]) for image in pictures if horizontal.contains(fitz.Rect(image["bbox"]))]
        native = native_text(value_rows[0]) if len(value_rows) == 1 and not vectors and not images else None
        if native:
            labels.append(native)
            continue
        alt = " ".join(normal(row[1]) for row in value_rows).strip()
        occupied = rect_union([r for r, _, _ in value_rows] + vectors + images or [rect])
        choice_crop = crop(page, fitz.Rect(x0, max(horizontal.y0, occupied.y0 - 2),
                           min(horizontal.x1, max(occupied.x1 + 3, x0 + 12)),
                           min(clip.y1, occupied.y1 + 2)), f"{item['id']}-choice-{letter}")
        labels.append(alt or "Printed option")
        if choice_crop:
            media["ABCD".index(letter)] = {"image": choice_crop, "alt": alt or f"Answer choice {letter}"}
    return labels, media or None

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for edition in extractor.BOOKS:
        parser.add_argument("--" + edition, type=Path, required=True)
    args = parser.parse_args()
    archive = json.loads((ROOT / "data" / "mathbook-archive.json").read_text())
    index = defaultdict(list)
    for item in archive:
        if item["status"] == "ready":
            index[item["edition"], item["page"]].append(item)
    (ROOT / "public" / "mathbook-layout").mkdir(exist_ok=True)
    output = {}
    for edition in extractor.BOOKS:
        with fitz.open(getattr(args, edition)) as book:
            for (source, page_number), items in index.items():
                if source != edition:
                    continue
                page = book[page_number - 1]
                page_rows = list(page_lines(page))
                drawings, pictures = page.get_drawings(), page.get_image_info()
                markers = extractor.numbered(page, edition)
                for item in items:
                    pos = next(rect for number, rect, _ in markers if number == item["item"])
                    right = pos.x0 > 290
                    bottom = min((r.y0 for _, r, _ in markers if (r.x0 > 290) == right and r.y0 > pos.y0 + 1), default=798 if edition != "v2" else 791)
                    left, edge = ((307, 570) if edition == "hard" else (305, 561)) if right else ((31, 287) if edition == "hard" else (36, 294))
                    clip = fitz.Rect(left, pos.y1 - 1, edge, bottom - 1)
                    rows = in_item(page_rows, clip)
                    if rows:
                        clip.y1 = min(clip.y1, max(row[0].y1 for row in rows) + 8)
                    found = defaultdict(list)
                    if item["type"] == "mcq":
                        for rect, value, chars in rows:
                            match = MARKER.match(value)
                            if match:
                                found[match[1]].append((match[1], rect, chars, match))
                        if not all(found[label] for label in "ABCD"):
                            continue
                    marks = [next((row for row in found[letter] if row[3][2].lstrip().startswith((")", "."))), found[letter][-1]) for letter in "ABCD"] if found else []
                    stem = render_stem(page, item, clip, rows, marks, drawings, pictures)
                    if not stem:
                        continue
                    choices, option_media = render_choices(page, item, clip, rows, marks, drawings, pictures)
                    output[item["id"]] = [stem, choices, option_media]
            print(edition, len(output), flush=True)
    (ROOT / "data" / "mathbook-layout.json").write_text(json.dumps(output, ensure_ascii=False, separators=(",", ":")) + "\n")
    used = {entry["image"] for stem, _, options in output.values()
            for entry in [*stem, *(options or {}).values()] if isinstance(entry, dict)}
    for asset in (ROOT / "public" / "mathbook-layout").glob("*.webp"):
        if WEB + asset.name not in used:
            asset.unlink()
    print("Structured layouts:", len(output), "| archived fallback:", sum(map(len, index.values())) - len(output))

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Extract the three supported editions. Requires PyMuPDF, Pillow and pdftotext."""
import argparse
import hashlib
import json
import re
import subprocess
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

import fitz
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
BOOKS = {"v2": "Mathbook v2.0", "v3": "Mathbook v3.0", "hard": "Hard Book v1.0"}
DOMAINS = ["Algebra", "Advanced Math", "Problem-Solving & Data Analysis", "Geometry & Trigonometry"]
MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]
CODENAMES = ["Jacobian", "Factorial", "Pi", "Axiom", "Mean", "Juxtapose", "Jordan", "Axis", "Sigma", "Octant", "Node", "Delta"]
NUMBER = r"[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:/[+-]?(?:\d+(?:\.\d*)?|\.\d+))?"
STARTERS = {("v2", 14, 26), ("v2", 14, 28), ("v2", 20, 60), ("v2", 21, 61), ("v3", 14, 6),
            ("v3", 49, 5), ("hard", 10, 18), ("hard", 18, 2), ("hard", 48, 9), ("hard", 74, 3)}

def lines(page):
    for block in page.get_text("dict", flags=fitz.TEXTFLAGS_DICT & ~fitz.TEXT_PRESERVE_IMAGES)["blocks"]:
        for line in block.get("lines", []):
            yield fitz.Rect(line["bbox"]), "".join(span["text"] for span in line["spans"]).strip()

def groups(pages):
    start = 0
    index = 0
    while index < len(pages):
        first = next((line.strip() for line in pages[index].splitlines() if line.strip()), "")
        if "Answers" in first:
            end = index
            answer_pages = [pages[index]]
            while index + 1 < len(pages) and re.match(r"^\s*Number\s+Answer", pages[index + 1]):
                index += 1
                answer_pages.append(pages[index])
            answers = {}
            for text in answer_pages:
                for line in text.splitlines():
                    fields = re.split(r"\s{2,}", line.strip())
                    if len(fields) not in (2, 4) or not fields[0].isdigit():
                        continue
                    for i in range(0, len(fields), 2):
                        if fields[i].isdigit():
                            answers[int(fields[i])] = fields[i + 1]
            yield first.replace("Answers:", "").replace("Answers", "").strip(), start, end, answers
            start = index + 1
        index += 1

def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()

def normal(text, template=False):
    text = unicodedata.normalize("NFKC", text).lower().replace("−", "-")
    if template:
        text = re.sub(r"\d+(?:[.,]\d+)*", "#", text)
    return " ".join(re.findall(r"[a-z]+|\d+|[#=+*/<>-]", text))

def domain_for(edition, group):
    if edition == "hard":
        return {"Algebra": DOMAINS[0], "Advanced Math": DOMAINS[1], "Geometry": DOMAINS[3], "Problem Solving": DOMAINS[2]}[group]
    for candidates, domain in [(("Linear",), DOMAINS[0]), (("Expressions", "Polynomials", "Exponents", "Functions", "Exponential", "Quadratics"), DOMAINS[1]),
                               (("Percent", "Unit", "Probability", "Mean", "Scatterplots", "Research"), DOMAINS[2])]:
        if group.startswith(candidates):
            return domain
    return DOMAINS[3]

def save_crop(page, rect, id):
    pixmap = page.get_pixmap(matrix=fitz.Matrix(2.55, 2.55), clip=rect, alpha=False, colorspace=fitz.csRGB)
    image = Image.frombytes("RGB", [pixmap.width, pixmap.height], pixmap.samples)
    path = ROOT / "public" / "mathbook-items" / (id + ".webp")
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "WEBP", quality=84, method=4)

def numbered(page, edition):
    hard = edition == "hard"
    out = []
    for loc, text in lines(page):
        marker = re.match(r"^(\d{1,3})\.\s*$" if hard else r"^(\d{1,3})\.\s*\[([^\]]+)\]", text)
        if not marker or loc.y1 >= 798:
            continue
        if hard and min(abs(loc.x0 - 36.54), abs(loc.x0 - 312.92)) >= .9:
            if not (page.number == 13 and int(marker[1]) == 34 and 323 < loc.x0 < 325):
                continue
        out.append((int(marker[1]), loc, "" if hard else marker[2]))
    return out

def read_book(edition, file):
    records = []
    doc = fitz.open(file)
    pages = subprocess.check_output(["pdftotext", "-layout", str(file), "-"], text=True).split("\f")
    for group, start, end, answers in groups(pages):
        seen = set()
        for index in range(start, end):
            page = doc[index]
            markers = numbered(page, edition)
            for ordinal, loc, date in markers:
                right = loc.x0 > 290
                others = [next.y0 for _, next, _ in markers if (next.x0 > 290) == right and next.y0 > loc.y0 + 1]
                limit = min(others, default=798 if edition != "v2" else 791)
                left, width = ((307, 570) if edition == "hard" else (305, 561)) if right else ((31, 287) if edition == "hard" else (36, 294))
                content = [(r, text) for r, text in lines(page) if left <= r.x0 < width and r.y0 >= loc.y1 - 1 and r.y1 < limit - 1]
                raw = "\n".join(text for r, text in content)
                # Keep the complete original item including graphics and both columns of answer choices.
                bottom = min(limit - 1, max((r.y1 for r, _ in content), default=loc.y1 + 18) + 13)
                rect = fitz.Rect(left, max(loc.y1 + 1, loc.y0), width, bottom)
                tag = date.lower()
                month = next((m + 1 for m, name in enumerate(MONTHS) if name in tag), None)
                year_match = re.search(r"20\d\d", tag)
                answer = answers.get(ordinal, "")
                variants = re.split(r"\s+or\s+|\s*;\s*", answer.strip().upper())
                letters = set(ch for _, text in content if (m := re.match(r"^([A-D])(?:\)|\.|\s)", text)) for ch in m[1])
                mcq = len(variants) == 1 and variants[0] in "ABCD" and len(variants[0]) == 1
                numeric = bool(variants) and all(re.fullmatch(NUMBER, v) for v in variants)
                status = "ready"
                if not raw or (mcq and not set("ABCD").issubset(letters)) or (numeric and set("ABCD").issubset(letters)) or not (mcq or numeric):
                    status = "needs_review"
                if edition == "v2" and group == "Quadratics" and ordinal >= 175:
                    status = "needs_review"  # The final answer-table entries are displaced.
                item_id = f"book-{edition}-p{index + 1}-{ordinal}"
                if (edition, index + 1, ordinal) in STARTERS:
                    status = "curated"
                stem = re.split(r"\nA(?:\)|\.|\s)", raw, maxsplit=1)[0]
                if not stem.strip():
                    stem = raw
                score = len(stem) / 65 + 1.6 * len(re.findall(r"√|π|≥|≤|−|\bx\b|\by\b|\bz\b", stem))
                if "graph" in stem or "table" in stem:
                    score += 2
                records.append(dict(id=item_id, book=BOOKS[edition], edition=edition, page=index + 1, item=ordinal,
                                    group=group, domain=domain_for(edition, group), month=month,
                                    year=int(year_match[0]) if year_match else None,
                                    drop="Drop " + CODENAMES[month - 1] if month else "Drop Elite Hard",
                                    tag=date or None, key=answer or None, text=raw, status=status,
                                    type="mcq" if mcq else "spr" if numeric else None,
                                    answers=[str("ABCD".index(variants[0]))] if mcq else variants if numeric else [],
                                    fingerprint=digest(normal(raw)), shape=digest(normal(stem, True)), complexity=round(score, 2),
                                    crop=f"/mathbook-items/{item_id}.webp"))
                save_crop(page, rect, item_id)
                seen.add(ordinal)
        for ordinal in sorted(set(answers) - seen):
            records.append(dict(id=f"book-{edition}-key-{end + 1}-{ordinal}", book=BOOKS[edition], edition=edition, page=None, item=ordinal,
                                group=group, domain=domain_for(edition, group), month=None, year=None, drop=None, tag=None,
                                key=answers[ordinal], text=None, status="key_only", type=None, answers=[], fingerprint=None, shape=None,
                                complexity=0, crop=None))
    return records

def main():
    parser = argparse.ArgumentParser()
    for edition in BOOKS:
        parser.add_argument("--" + edition, type=Path, required=True)
    args = parser.parse_args()
    records = [record for edition in BOOKS for record in read_book(edition, getattr(args, edition))]
    exact = {}
    for item in sorted(records, key=lambda r: r["status"] != "curated"):
        item["canonical"] = None
        if item["status"] in ("curated", "ready"):
            # Month-specific provenance remains independently assignable for exam pools.
            key = (item["month"], item["domain"], item["fingerprint"], item["key"].upper())
            item["canonical"] = exact.setdefault(key, item["id"])
    for item in records:
        if item["canonical"] and item["id"] != item["canonical"]:
            item["status"] = "duplicate"
    (ROOT / "data" / "mathbook-archive.json").write_text(json.dumps(records, ensure_ascii=False, separators=(",", ":")) + "\n")
    for book in BOOKS:
        rows = [r for r in records if r["edition"] == book]
        print(book, len(rows), dict(Counter(r["status"] for r in rows)))
    print("Gradeable by source month", dict(sorted(Counter(r["month"] or 0 for r in records if r["status"] in ("ready", "curated")).items())))

if __name__ == "__main__":
    main()

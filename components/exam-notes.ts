import type { Highlight as StudyHighlight } from "@/lib/study-types";

export function selectedHighlight(container: HTMLElement): StudyHighlight | null {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount !== 1) return null;
  const range = selection.getRangeAt(0);
  if (!container.contains(range.startContainer) || !container.contains(range.endContainer)) return null;
  const before = document.createRange();
  before.selectNodeContents(container);
  before.setEnd(range.startContainer, range.startOffset);
  const start = before.toString().length;
  const text = range.toString();
  return text.trim() ? { start, end: start + text.length, text } : null;
}

export function paintHighlights(container: HTMLElement, highlights: StudyHighlight[]) {
  if (!CSS.highlights || typeof Highlight === "undefined") return;
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  let offset = 0;
  const nodes: { node: Node; start: number; end: number }[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const end = offset + (node.textContent?.length ?? 0);
    nodes.push({ node, start: offset, end });
    offset = end;
  }
  const ranges = highlights.flatMap(({ start, end }) => {
    const left = nodes.find((item) => item.end > start);
    const right = nodes.find((item) => item.end >= end);
    if (!left || !right || start < 0 || end <= start) return [];
    const range = document.createRange();
    range.setStart(left.node, start - left.start);
    range.setEnd(right.node, end - right.start);
    return [range];
  });
  CSS.highlights.set("berryprep-annotation", new Highlight(...ranges));
}

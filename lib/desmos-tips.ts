export function desmosTip(id: string) {
  if (id === "alg-1" || /^(?:skill-0|exam-\d+-0)-0-/.test(id)) return "Graph each side as a separate expression and check the x-coordinate of their intersection.";
  if (id === "adv-2" || /^(?:skill-4|exam-\d+-4)-[01]-/.test(id)) return "Enter the quadratic as y = f(x), then select the x-intercepts to read its real roots.";
  if (/^(?:skill-2|exam-\d+-2)-0-/.test(id)) return "Enter both equations on separate lines and select the intersection to read both coordinates.";
  if (id === "skill-1-graph" || /^(?:skill-1|exam-\d+-1)-1-/.test(id)) return "Enter the two points in a table and use y₁ ~ mx₁ + b to find the slope m.";
  return undefined;
}

import { domains, type Domain } from "./question-types";

const names = [
  ["Linear equations in one variable", 0], ["Linear functions", 0], ["Systems of two linear equations", 0],
  ["Nonlinear functions", 1], ["Quadratic equations", 1], ["Equivalent expressions", 1],
  ["Ratios, rates, and proportions", 2], ["Percentages", 2], ["Probability and conditional probability", 2], ["One-variable data", 2],
  ["Area and volume", 3], ["Lines, angles, and triangles", 3], ["Right triangles and trigonometry", 3], ["Circles", 3],
] as const;

export const skills = names.map(([name, domain], id) => ({ id, name, domain: domains[domain] }));

const existing: Record<string, number> = {
  "alg-1": 0, "alg-2": 2, "alg-3": 2, "adv-1": 5, "adv-2": 4, "adv-3": 4,
  "data-1": 7, "data-2": 9, "data-3": 9, "geo-1": 12, "geo-2": 13, "geo-3": 12,
  ...Object.fromEntries([
    [0,5,6,10,1,5,1,4,7,2,3,10,0,8,4,1,4,11,0,9,2,5],
    [1,3,13,1,9,5,1,12,3,2,9,4,13,1,4,9,0,5,10,4,0,4],
  ].flatMap((module, m) => module.map((skill, i) => [`mock-${m + 1}-${i + 1}`, skill]))),
};

export function skillFor(id: string, domain: Domain, subtopic?: string) {
  const topic = subtopic && skills.find((skill) => skill.domain === domain && skill.name === subtopic);
  if (topic) return topic.id;
  const mapped = existing[id] ?? (id.startsWith("skill-") ? Number(id.split("-")[1]) : id.startsWith("exam-") ? Number(id.split("-")[2]) : -1);
  return skills[mapped]?.domain === domain ? mapped : skills.findIndex((skill) => skill.domain === domain);
}

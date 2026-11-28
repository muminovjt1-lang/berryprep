import "server-only";
import type { Question } from "@/lib/question-types";
import { ELITE_DROP, getDropCodename } from "@/lib/examCodenames";

const v2 = "Mathbook v2.0";
const v3 = "Mathbook v3.0";
const hard = "Hard Book v1.0";
const algebra = "Algebra";
const advanced = "Advanced Math";
const geometry = "Geometry & Trigonometry";
const data = "Problem-Solving & Data Analysis";
const linear = "Linear equations in one variable";
const equivalent = "Equivalent expressions";
const S = String.raw;

function source(book: string, page: number, item: number, month?: number, year?: number) {
  return { source_book: book, source_page: page, source_item: item, exam_month: month, exam_year: year,
    drop_name: month ? getDropCodename(month, year) : ELITE_DROP };
}

export const bookQuestions: Question[] = [
  { id: "book-v2-p14-26", ...source(v2,14,26,3,2024), domain: algebra, subtopic: linear, difficulty: "Medium", type: "spr", answer: "96",
    prompt: S`If $8+\frac{9(6-x)}{4}=\frac{7(6-x)}{3}$, what is the value of $6-x$?`,
    explanation: [S`Let $u=6-x$. Then $8=\left(\frac73-\frac94\right)u=\frac{u}{12}$.`, S`Multiply by $12$ to obtain $u=96$.`] },
  { id: "book-v2-p14-28", ...source(v2,14,28,5,2024), domain: advanced, subtopic: equivalent, difficulty: "Easy", type: "spr", answer: "11",
    prompt: S`The expression $(5x^3-2)-(-6x^3+3)$ is equivalent to $bx^3-5$. What is $b$?`,
    explanation: [S`Distribute the minus sign to get $5x^3-2+6x^3-3$.`, S`Combine like terms: $11x^3-5$. Thus $b=11$.`] },
  { id: "book-v2-p20-60", ...source(v2,20,60,11,2024), domain: data, subtopic: "Ratios, rates, and proportions", difficulty: "Medium", type: "mcq", answer: 2,
    prompt: S`One gallon of sealant costs $23$ dollars and covers $250$ square feet. A deck has area $d$ square feet. Which equation gives the cost $c$, in dollars, of covering it twice?`,
    choices: [S`$c=\frac{250d}{23}$`, S`$c=\frac{500d}{23}$`, S`$c=23\left(\frac{d}{125}\right)$`, S`$c=23\left(\frac{d}{250}\right)$`],
    explanation: [S`Two coats require coverage of $2d$ square feet, or $\frac{2d}{250}=\frac{d}{125}$ gallons.`, S`Multiply the number of gallons by $23$ dollars per gallon.`] },
  { id: "book-v2-p21-61", ...source(v2,21,61,12,2024), domain: algebra, subtopic: linear, difficulty: "Medium", type: "mcq", answer: 2,
    prompt: S`If $PC=N(44-C)$, which expression gives $C$ for distinct positive $P$ and $N$?`,
    choices: [S`$\frac{C(N+P)}{N}$`, S`$\frac{PC}{44-C}$`, S`$\frac{44N}{N+P}$`, S`$\frac{44N}{P+1}$`],
    explanation: [S`Distribute and collect $C$ terms: $PC=44N-NC$, so $(P+N)C=44N$.`, S`Divide by the positive quantity $P+N$.`] },
  { id: "book-v3-p14-6", ...source(v3,14,6,8,2025), domain: algebra, subtopic: linear, difficulty: "Medium", type: "mcq", answer: 2,
    prompt: S`If $|16-2x|=58$, which of the following is a possible value of $8-x$?`,
    choices: ["$0$", "$8$", "$29$", "$42$"],
    explanation: [S`Factor $16-2x=2(8-x)$, so $2|8-x|=58$.`, S`Then $8-x=29$ or $8-x=-29$. The only listed value is $29$.`] },
  { id: "book-v3-p49-5", ...source(v3,49,5,9,2025), domain: advanced, subtopic: equivalent, difficulty: "Easy", type: "mcq", answer: 3,
    prompt: S`Which expression is equivalent to $v^4-450v^3$?`,
    choices: ["$(v^2-45)(v^2-10)$", "$(v^2+45)(v^2-10)$", "$v^3(v+450)$", "$v^3(v-450)$"],
    explanation: [S`Both terms are divisible by $v^3$. Their quotients are $v$ and $-450$.`, S`Factoring gives $v^3(v-450)$.`] },
  { id: "book-hard-p10-18", ...source(hard,10,18), domain: algebra, subtopic: "Systems of two linear equations", difficulty: "Hard", type: "spr", answer: "-648",
    prompt: S`The system below has exactly one solution. What value can the constant $w$ not equal?
$$-32x+18y+150=15y+4x$$
$$52+\frac{w}{3}x+18y=-32$$`,
    explanation: [S`The first equation simplifies to $-12x+y=-50$, and the second to $\frac{w}{3}x+18y=-84$.`, S`Multiply the first equation by $18$ to match the $y$ coefficient. Its $x$ coefficient becomes $-216$ and its right side becomes $-900$.`, S`Equal $x$ coefficients would yield inconsistent equations. Solve $w/3=-216$ to get the excluded value $-648$.`] },
  { id: "book-hard-p18-2", ...source(hard,18,2), domain: advanced, subtopic: "Quadratic equations", difficulty: "Hard", type: "spr", answer: "140",
    prompt: S`The roots of $x^2+12x+35=0$ are $r<s$. The roots of $x^2+12x+27=0$ are $t<u$. A third equation, $x^2+24x+c=0$, has roots $r+u$ and $s+t$. What is $c$?`,
    explanation: [S`Factoring the first two equations gives $(r,s)=(-7,-5)$ and $(t,u)=(-9,-3)$.`, S`The new roots are $-7-3=-10$ and $-5-9=-14$.`, S`The constant term of a monic quadratic is the product of its roots, so $c=(-10)(-14)=140$.`] },
  { id: "book-hard-p48-9", ...source(hard,48,9), domain: geometry, subtopic: "Area and volume", difficulty: "Hard", type: "mcq", answer: 2,
    prompt: S`A right circular cylinder has radius $r$ and height $h$. A second right circular cylinder has $576$ times the volume of the first. Which pair can be the second cylinder’s radius $R$ and height $H$?`,
    choices: ["$R=9r,\ H=8h$", "$R=9r,\ H=64h$", "$R=8r,\ H=9h$", "$R=64r,\ H=9h$"],
    explanation: [S`By $V=\pi r^2h$, the ratio of the volumes is $(R/r)^2(H/h)$.`, S`The third choice gives $8^2\cdot9=576$. The other choices give $648$, $5184$, and $36864$.`] },
  { id: "book-hard-p74-3", ...source(hard,74,3), domain: data, subtopic: "Percentages", difficulty: "Hard", type: "spr", answer: "15100",
    prompt: S`In a survey, the number of undergraduates was $7450\%$ of the number of postdoctoral researchers. The $3576$ graduate students surveyed were $24\%$ of the number of undergraduates. What was the total number of undergraduates and postdoctoral researchers surveyed?`,
    explanation: [S`Let $U$ be the number of undergraduates. Since $0.24U=3576$, $U=14900$.`, S`The number of postdoctoral researchers was $14900/74.5=200$.`, S`Add the two counts: $14900+200=15100$.`] },
];

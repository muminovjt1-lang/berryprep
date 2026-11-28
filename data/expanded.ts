import "server-only";
import { difficulties, type Question } from "@/lib/question-types";
import { skills } from "@/lib/skills";

type Example = [prompt: string, answer: number, firstStep: string, secondStep: string, distractors?: [number, number, number]];
const q = (prompt: string, answer: number, first: string, second: string, choices?: [number,number,number]): Example => [prompt,answer,first,second,choices];

const templates = [
  (n: number, level: number) => {
    const x = n + 4;
    if (!level) return q(`If $4x+${n}=${4*x+n}$, what is $x$?`,x,`Subtract $${n}$ from each side.`,`Divide $4x=${4*x}$ by $4$ to get $x=${x}$.`,[x-1,x+1,4*x]);
    if (level === 1) return q(`A repair shop charges a flat fee of $18$ dollars plus $${n+10}$ dollars per hour. A bill totals $${18+(n+10)*x}$ dollars. How many hours of work does the bill cover?`,x,`Subtract $18$ to isolate the hourly charges of $${(n+10)*x}$ dollars.`,`Divide by the hourly rate $${n+10}$ to find $${x}$ hours.`);
    return q(`For what value of $k$ does $5(2x+${n})=kx+${5*n+1}$ have no solution?`,10,`Expand the left side to obtain $10x+${5*n}$.`,`When $k=10$, the $x$-terms cancel and the constants differ. Every other $k$ gives a nonzero coefficient of $x$ and one solution.`,[5,2*n,5*n]);
  },
  (n: number, level: number) => {
    if (!level) return q(`The function $f$ is defined by $f(x)=3x+${n}$. What is $f(5)$?`,15+n,`Replace $x$ with $5$.`,`Evaluate $3(5)+${n}=${15+n}$.`,[5+n,15,3*n]);
    const m = n+3;
    if (level === 1) return q(`A linear function $f$ satisfies $f(2)=${2*m+4}$ and $f(6)=${6*m+4}$. What is its rate of change?`,m,`From $x=2$ to $x=6$, the output increases by $${4*m}$.`,`Divide the change in output by $6-2=4$ to obtain $${m}$.`);
    return q(`A line perpendicular to $y=-\\frac{1}{${m}}x+2$ passes through $(3,${3*m+n})$. What is the $y$-intercept of this perpendicular line?`,n,`The negative reciprocal of $-\\frac{1}{${m}}$ is $${m}$.`,`Substitute the point into $y=${m}x+b$. Solving gives $b=${3*m+n}-3(${m})=${n}$.`,[n+1,3*m+n,3*m]);
  },
  (n: number, level: number) => {
    const x=n+3, y=n+1, sum=x+y;
    if (!level) return q(`The equations $y=x-2$ and $x+y=${sum}$ form a system. What is the value of $x$?`,x,`Substitute $x-2$ for $y$.`,`Solve $2x-2=${sum}$ to get $x=${x}$.`,[y,sum,x+1]);
    if (level===1) return q(`A shop sells pens for $3$ dollars and notebooks for $7$ dollars. It sells $${sum}$ items for $${3*y+7*x}$ dollars. How many notebooks are sold?`,x,`For $b$ notebooks there are $${sum}-b$ pens.`,`Use $3(${sum}-b)+7b=${3*y+7*x}$ to get $4b=${4*x}$, so $b=${x}$.`);
    return q(`The system $2x+3y=${2*x+3*y}$ and $ax+9y=${6*x+9*y}$ has infinitely many solutions. What is $a$?`,6,`The second expression has three times the $y$ coefficient and the constant term of the first equation.`,`Multiply the $x$ coefficient by the same factor. Thus $a=3(2)=6$.`,[2,3,9]);
  },
  (n: number, level: number) => {
    const a=n+3;
    if (!level) return q(`A population is modeled by $P(t)=${a}(2)^t$. What is $P(3)$?`,a*8,`Substitute $3$ for the exponent.`,`Since $2^3=8$, multiply $${a}$ by $8$ to get $${a*8}$.`,[a*4,a*6,a*16]);
    if (level===1) return q(`The graph of $g(x)=-(x-${a})^2+9$ has a maximum. At what value of $x$ does it occur?`,a,`The squared expression is always nonnegative.`,`The negative square is greatest when the square is zero. This occurs at $x=${a}$.`);
    return q(`An exponential function $h(x)=ab^x$ satisfies $h(2)=${4*a}$ and $h(5)=${32*a}$. What is $h(1)$?`,2*a,`Divide $h(5)$ by $h(2)$ to get $b^3=8$, so $b=2$.`,`Going from $x=2$ to $x=1$ divides the output by $2$. The result is $${2*a}$.`,[a,4*a,8*a]);
  },
  (n: number, level: number) => {
    const a=n+3, b=a+4;
    if (!level) return q(`What is the larger solution of $(x-${a})(x-${b})=0$?`,b,`At least one factor must equal zero.`,`The roots are $${a}$ and $${b}$, so the larger root is $${b}$.`,[a,a+b,b+1]);
    if (level===1) return q(`The equation $x^2-${a+b}x+${a*b}=0$ has two solutions. What is the difference between the larger and smaller solutions?`,4,`The product $${a*b}$ and sum $${a+b}$ identify the factors $(x-${a})(x-${b})$.`,`Subtract the smaller root from the larger root to get $${b}-${a}=4$.`);
    return q(`For what value of $c$ does $x^2-${2*a}x+c=0$ have exactly one distinct real solution?`,a*a,`One distinct real root means the discriminant is zero.`,`Set $(${2*a})^2-4c=0$. Therefore $c=${a*a}$.`,[a,2*a,2*a*a]);
  },
  (n: number, level: number) => {
    const a=n+3;
    if (!level) return q(`The expression $3(x+${a})+5x$ is equivalent to $bx+c$. What is $c$?`,3*a,`Distribute $3$ to both terms inside the parentheses.`,`Combine the $x$-terms. The constant term is $3(${a})=${3*a}$.`,[a,8,a+3]);
    if (level===1) return q(`For $x\\ne ${a}$, $\\frac{x^2-${a*a}}{x-${a}}$ is equivalent to $x+k$. What is $k$?`,a,`Factor the numerator as $(x-${a})(x+${a})$.`,`Because $x\\ne ${a}$, cancel the common factor. The remaining expression is $x+${a}$.`);
    return q(`The polynomial $(x+${a})^2-(x-${a})^2$ is equivalent to $kx$. What is $k$?`,4*a,`Expand both squares. The $x^2$ and constant terms cancel.`,`Subtract the two linear coefficients: $${2*a}-(-${2*a})=${4*a}$.`,[a,2*a,a*a]);
  },
  (n: number, level: number) => {
    const a=n+4;
    if (!level) return q(`A pump moves $${6*a}$ liters every $6$ minutes at a constant rate. How many liters does it move in $9$ minutes?`,9*a,`Divide $${6*a}$ by $6$ to find $${a}$ liters per minute.`,`Multiply the rate by $9$ to get $${9*a}$ liters.`,[6*a,8*a,10*a]);
    if (level===1) return q(`A map uses a scale of $3$ centimeters to $${a}$ kilometers. Two points are $18$ centimeters apart on the map. How many kilometers apart are they?`,6*a,`The map distance is $18/3=6$ scale units.`,`Multiply $6$ by $${a}$ kilometers to obtain $${6*a}$.`);
    return q(`Two machines together make $${12*a}$ pieces in $6$ minutes. The first machine alone makes $${3*a}$ pieces in $3$ minutes. At its constant rate, how many pieces does the second machine make in $15$ minutes?`,15*a,`The combined rate is $${2*a}$ per minute. The first machine contributes $${a}$ per minute.`,`The second rate is $${a}$ per minute, so in $15$ minutes it makes $${15*a}$ pieces.`,[6*a,12*a,30*a]);
  },
  (n: number, level: number) => {
    const a=100*(n+2);
    if (!level) return q(`What is $15\\%$ of $${a}$?`,a*.15,`Write $15\\%$ as $0.15$.`,`Multiply $${a}(0.15)=${a*.15}$.`,[a*.1,a*.2,a*.85]);
    if (level===1) return q(`A jacket costs $${a*.8}$ dollars after a $20\\%$ discount. What was its original price in dollars?`,a,`The sale price is $80\\%$ of the original price.`,`Divide $${a*.8}$ by $0.8$ to obtain $${a}$.`);
    return q(`A population increases by $25\\%$ in one year and then decreases by $20\\%$ in the next. If the final population is $${a}$, what was the initial population?`,a,`Use multipliers $1.25$ and $0.8$ for the two changes.`,`The product $1.25(0.8)=1$, so the initial population is also $${a}$.`,[a*.8,a*1.25,a+25]);
  },
  (n: number, level: number) => {
    const a=n+3;
    if (!level) return q(`A bag contains $${a}$ blue counters and $${3*a}$ red counters. What percentage of the counters are blue?`,25,`There are $${a}+${3*a}=${4*a}$ counters total.`,`The blue fraction is $\\frac14$, which equals $25\\%$.`,[20,33,75]);
    if (level===1) return q(`In a class, $${2*a}$ of the $${5*a}$ students who play sports also study music. A randomly selected student is known to play sports. Enter the probability that this student studies music as a decimal.`,0.4,`The sample space is limited to the $${5*a}$ students who play sports.`,`Divide the number who also study music by that total: $\\frac25=0.4$.`);
    return q(`A box contains $${a}$ green tokens and $${a}$ gold tokens. After one green token is removed, $${a-1}$ more tokens are removed, all gold. How many of the remaining tokens are green?`,a-1,`There are $${a-1}$ green tokens and $1$ gold token left.`,`Only gold tokens were removed after the first removal, so the green count is $${a}-1=${a-1}$.`);
  },
  (n: number, level: number) => {
    const a=n+10;
    if (!level) return q(`What is the median of the data set $${a},${a+2},${a+6},${a+9},${a+11}$?`,a+6,`The values already appear in order.`,`With five values, the median is the third value, $${a+6}$.`,[a+2,a+5,a+9]);
    if (level===1) return q(`Five measurements have mean $${a}$. A sixth measurement is added and the new mean is $${a+2}$. What is the sixth measurement?`,a+12,`The first five add up to $${5*a}$.`,`The new total is $${6*(a+2)}$. The difference is $${a+12}$.`);
    return q(`A group of $12$ students has a mean score of $${a+50}$ and a group of $8$ has a mean score of $${a+60}$. What is the combined mean?`,a+54,`The totals are $12(${a+50})$ and $8(${a+60})$.`,`Add them and divide by $20$ students to get $${a+54}$.`,[a+52,a+55,a+56]);
  },
  (n: number, level: number) => {
    const a=n+3;
    if (!level) return q(`A rectangle has sides of length $${a}$ and $${a+4}$. What is its area?`,a*(a+4),`Rectangle area is length times width.`,`Multiply $${a}(${a+4})=${a*(a+4)}$.`,[2*a+4,2*a+8,a*a]);
    if (level===1) return q(`A cylinder has radius $${a}$ and height $5$. Its volume is $k\\pi$. What is $k$?`,5*a*a,`Use $V=\\pi r^2h$.`,`Substitute $r=${a}$ and $h=5$ to get $k=${5*a*a}$.`);
    return q(`Two similar solids have corresponding side lengths of $4$ and $6$. The larger solid has volume $${27*a}$ cubic units. What is the volume of the smaller solid?`,8*a,`The linear scale factor from the larger solid to the smaller is $2/3$.`,`Multiply the volume by the cube of the scale factor: $${27*a}(2/3)^3=${8*a}$.`,[12*a,18*a,27*a]);
  },
  (n: number, level: number) => {
    const a=n+40;
    if (!level) return q(`Two angles of a triangle measure $${a}^\\circ$ and $65^\\circ$. What is the third angle in degrees?`,115-a,`A triangle's angles sum to $180^\\circ$.`,`Subtract $${a}+65$ from $180$ to get $${115-a}$.`,[a,65,180-a]);
    if (level===1) return q(`A transversal crosses two parallel lines. An interior angle measures $${a}^\\circ$. What is the measure in degrees of the interior angle on the same side of the transversal?`,180-a,`Same-side interior angles are supplementary.`,`Subtract $${a}$ from $180$ to obtain $${180-a}$.`);
    return q(`In a triangle, an exterior angle measures $${2*a+10}^\\circ$. One nonadjacent interior angle measures $10^\\circ$ more than the other. What is the larger nonadjacent interior angle in degrees?`,a+10,`The exterior angle equals the sum of the two nonadjacent angles.`,`If the smaller is $x$, solve $x+(x+10)=${2*a+10}$. The larger is $${a+10}$.`,[a,2*a,180-2*a-10]);
  },
  (n: number, level: number) => {
    const a=n+2;
    if (!level) return q(`A right triangle has legs of lengths $${3*a}$ and $${4*a}$. What is its hypotenuse?`,5*a,`Use $c^2=a^2+b^2$ for the hypotenuse.`,`The legs are multiples of $3$ and $4$, so the hypotenuse is the same multiple of $5$, or $${5*a}$.`,[4*a,6*a,7*a]);
    if (level===1) return q(`In a right triangle, one acute angle is $30^\\circ$ and the side opposite it is $${a}$ units long. How long is the hypotenuse?`,2*a,`The $30^\\circ$ side is the shortest leg.`,`In a $30^\\circ$–$60^\\circ$–$90^\\circ$ triangle the hypotenuse is twice that leg, or $${2*a}$.`);
    return q(`For acute angle $A$ in a right triangle, $\\cos A=\\frac{12}{13}$. The side adjacent to $A$ has length $${12*a}$. What is the length of the opposite side?`,5*a,`The cosine ratio gives a hypotenuse of $${13*a}$.`,`The Pythagorean theorem gives the opposite side as $\\sqrt{(${13*a})^2-(${12*a})^2}=${5*a}$.`,[4*a,12*a,13*a]);
  },
  (n: number, level: number) => {
    const a=n+3;
    if (!level) return q(`A circle has diameter $${2*a}$. Its circumference is $k\\pi$. What is $k$?`,2*a,`The circumference formula is $C=\\pi d$.`,`Multiply $\\pi$ by the diameter $${2*a}$, so $k=${2*a}$.`,[a,4*a,a*a]);
    if (level===1) return q(`A circle has radius $${a}$. A sector has central angle $90^\\circ$ and area $k\\pi$. What is $k$?`,a*a/4,`A $90^\\circ$ sector is one fourth of a circle.`,`The circle area is $${a*a}\\pi$, so the sector's coefficient is $${a*a}/4=${a*a/4}$.`);
    return q(`A circle centered at $(${a},2)$ passes through $(${a+6},10)$. The circle equation has the form $(x-${a})^2+(y-2)^2=r^2$. What is $r^2$?`,100,`The horizontal and vertical displacements from the center are $6$ and $8$.`,`Their squared sum is $6^2+8^2=100$, which equals $r^2$.`,[10,64,196]);
  },
];

export function makeSkillQuestions(values: number[], prefix: string): Question[] {
  return templates.flatMap((template, skill) =>
  difficulties.flatMap((difficulty, level) => values.map((n, variant): Question => {
    const [prompt, answer, first, second, distractors] = template(n, level);
    const base = { id: `${prefix}-${skill}-${level}-${variant}`, domain: skills[skill].domain, difficulty, prompt, explanation: [first, second] };
    if (!distractors || new Set([answer,...distractors]).size !== 4) return { ...base, type: "spr", answer: String(answer) };
    const index = (skill + level + variant) % 4;
    const choices = distractors.map((value) => `$${value}$`);
    choices.splice(index, 0, `$${answer}$`);
    return { ...base, type: "mcq", choices: choices as [string,string,string,string], answer: index };
  })),
);}

export const expandedQuestions = makeSkillQuestions([2, 3], "skill");

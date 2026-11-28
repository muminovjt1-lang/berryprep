import "server-only";
import { domains, type Difficulty, type Question } from "@/lib/question-types";

type Item = [
  domain: 0 | 1 | 2 | 3,
  difficulty: Difficulty,
  prompt: string,
  answer: string,
  steps: [string, string, ...string[]],
  distractors?: [string, string, string],
];

const banks: [Item[], Item[]] = [
  [
    [0, "Easy", "If $5x-8=27$, what is the value of $x$?", "7", ["Add $8$ to both sides to get $5x=35$.", "Divide by $5$ to get $x=7$."], ["5","6","9"]],
    [1, "Easy", "Which expression is equivalent to $(x+5)(x-2)$?", "x^2+3x-10", ["Distribute to get $x^2-2x+5x-10$.", "Combine the linear terms to get $x^2+3x-10$."], ["x^2+7x-10","x^2+3x+10","x^2-3x-10"]],
    [2, "Easy", "A printer makes $84$ pages in $7$ minutes at a constant rate. At this rate, how many pages will it make in $12$ minutes?", "144", ["The unit rate is $84/7=12$ pages per minute.", "Multiply by $12$ minutes to get $144$ pages."], ["96","132","156"]],
    [3, "Easy", "A rectangle has a perimeter of $42$ centimeters and a length of $13$ centimeters. What is its area in square centimeters?", "104", ["The length plus width is half the perimeter, or $21$.", "The width is $21-13=8$, so the area is $13(8)=104$."], ["84","91","126"]],
    [0, "Easy", "What is the slope of the line through $(-2,3)$ and $(4,15)$?", "2", ["The change in $y$ is $15-3=12$.", "The change in $x$ is $4-(-2)=6$, so the slope is $12/6=2$."], ["1/2","3","6"]],
    [1, "Easy", "For $x>0$, which expression is equivalent to $x^3x^{1/2}$?", "x^{7/2}", ["Both factors have the same base, so add the exponents.", "The sum is $3+\\frac12=\\frac72$."], ["x^{3/2}","x^{5/2}","x^{6}"]],
    [0, "Medium", "A rental service charges a flat fee and a constant hourly rate. A $3$-hour rental costs $38$ dollars, and a $7$-hour rental costs $70$ dollars. What is the flat fee in dollars?", "14", ["The hourly rate is $(70-38)/(7-3)=8$ dollars.", "Subtract the hourly charges from the first total. The flat fee is $38-3(8)=14$ dollars."]],
    [1, "Medium", "What is the larger solution to $x^2-11x+24=0$?", "8", ["Factor the expression as $(x-3)(x-8)$.", "The solutions are $3$ and $8$, with $8$ the larger."]],
    [2, "Medium", "A store raised a price by $20\\%$ and then reduced the new price by $20\\%$. If the original price was $125$ dollars, what is the final price in dollars?", "120", ["After the increase, the price is $125(1.20)=150$ dollars.", "Apply the decrease to the new price. The result is $150(0.80)=120$ dollars."], ["100","125","130"]],
    [0, "Medium", "The equations $y=2x+1$ and $y=-x+13$ describe two lines. What is the $y$-coordinate of their intersection?", "9", ["At the intersection, $2x+1=-x+13$.", "Solve $3x=12$ to get $x=4$. Substitution gives $y=2(4)+1=9$."], ["4","8","12"]],
    [1, "Medium", "The function $g(x)=4(1.5)^x$ models a population in thousands. By what percent does the population increase when $x$ increases by $1$?", "50\\%", ["Increasing the exponent by $1$ multiplies the population by $1.5$.", "The factor is $1+0.5$, so the increase is $50\\%$."], ["15\\%","40\\%","150\\%"]],
    [3, "Medium", "A right circular cylinder has radius $3$ and height $8$. Its volume is $k\\pi$ cubic units. What is $k$?", "72", ["Cylinder volume is $V=\\pi r^2h$.", "Substitute to get $V=\\pi(3)^2(8)=72\\pi$, so $k=72$."]],
    [0, "Medium", "A school bus holds at most $48$ passengers. There are already $17$ passengers aboard. What is the greatest number of additional groups of $4$ that can board?", "7", ["Write the capacity condition $17+4g\\le48$.", "This gives $g\\le7.75$. The greatest feasible whole number is $7$."], ["6","8","12"]],
    [2, "Medium", "A bag contains $5$ black counters, $3$ white counters, and $4$ gray counters. A randomly chosen counter is known to be either black or gray. What is the probability it is gray?", "4/9", ["The condition limits the possible counters to the $5+4=9$ black or gray counters.", "Of those counters, $4$ are gray, so the probability is $\\frac49$."], ["1/3","5/9","3/4"]],
    [1, "Medium", "What is the minimum value of $h(x)=(x+3)^2-7$?", "-7", ["For all real $x$, $(x+3)^2\\ge0$.", "The square equals zero at $x=-3$, so the minimum is $-7$."], ["-10","-3","7"]],
    [0, "Medium", "The function $f$ is linear, with $f(2)=11$ and $f(6)=23$. What is $f(10)$?", "35", ["The slope is $(23-11)/(6-2)=3$.", "From $x=6$ to $x=10$, the output increases by $4(3)=12$. Thus $f(10)=35$."]],
    [1, "Hard", "The equation $x^2+bx+36=0$ has exactly one distinct real solution. If $b>0$, what is the value of $b$?", "12", ["A quadratic has one distinct real solution when its discriminant equals zero.", "Here, $b^2-4(36)=0$, so $b^2=144$. Since $b>0$, $b=12$."], ["6","18","36"]],
    [3, "Medium", "Two similar triangles have corresponding side lengths of $8$ and $12$. The smaller triangle has area $48$. What is the area of the larger triangle?", "108", ["The linear scale factor from small to large is $12/8=3/2$.", "Areas scale by its square, so the larger area is $48(3/2)^2=108$."], ["72","96","120"]],
    [0, "Hard", "For which value of $a$ does $4(ax+3)=20x+12$ have infinitely many solutions?", "5", ["Distribute to get $4ax+12=20x+12$.", "The equation must hold for every $x$. Match coefficients to get $4a=20$, so $a=5$."], ["1","4","8"]],
    [2, "Hard", "A science teacher records measurements in two classes. Class A has $24$ students and a mean of $73$. Class B has $16$ students and a mean of $83$. What is the mean for all $40$ students?", "77", ["Multiply each mean by its class size to recover the totals. They are $24(73)=1752$ and $16(83)=1328$.", "Divide the combined total by $40$ to obtain $3080/40=77$."], ["75","78","80"]],
    [0, "Hard", "A seller makes $6$ dollars per notebook and $9$ dollars per planner. The seller sold $40$ items and made $288$ dollars. How many more notebooks than planners did the seller sell?", "8", ["Let $p$ be the number of planners. Then $6(40-p)+9p=288$.", "Solve $3p=48$ to get $p=16$. There were $24$ notebooks, which is $8$ more than the number of planners."]],
    [1, "Hard", "The polynomial $p(x)=x^3-4x^2+cx+12$ is divisible by $x-3$. What is $c$?", "-1", ["By the factor theorem, $p(3)=0$.", "Substitute to obtain $27-36+3c+12=0$, so $3c=-3$ and $c=-1$."], ["-3","1","3"]],
  ],
  [
    [0, "Easy", "The line $y=9-4x$ intersects the $y$-axis at $(0,b)$. What is $b$?", "9", ["Every point on the $y$-axis has $x=0$.", "Substitute to get $y=9-4(0)=9$."], ["-4","0","4"]],
    [1, "Easy", "If $f(x)=x^2-2x+7$, what is $f(-3)$?", "22", ["Replace $x$ with $-3$ to get $(-3)^2-2(-3)+7$.", "Evaluate to get $9+6+7=22$."], ["4","10","16"]],
    [3, "Easy", "The circumference of a circle is $18\\pi$. What is the radius of the circle?", "9", ["The formula is $C=2\\pi r$.", "Divide $18\\pi$ by $2\\pi$ to find $r=9$."], ["6","18","81"]],
    [0, "Medium", "A line in the $xy$-plane is parallel to $3x+2y=12$ and passes through $(2,5)$. What is the $y$-intercept of the line?", "8", ["The given line has slope $-3/2$, which the parallel line shares.", "In $y=-\\frac32x+b$, substitute $(2,5)$ to get $5=-3+b$, so $b=8$."], ["2","5","12"]],
    [2, "Medium", "A survey is intended to estimate the proportion of all households in a town that compost. Which sampling method best supports a conclusion about all households in the town?", "Randomly select households from the town’s address list.", ["The target population is all households in the town.", "Random selection from the town’s address list gives households across the population a chance to be sampled."], ["Survey visitors to a composting workshop.", "Survey households on the street nearest town hall.", "Survey residents who reply to a gardening club poll."]],
    [1, "Medium", "For $x\\ne 5$, which expression is equivalent to $\\frac{x^2-25}{x-5}$?", "x+5", ["Factor the difference of squares as $(x-5)(x+5)$.", "Cancel $x-5$, which is nonzero by the given restriction."], ["x-5","x+25","x^2+5"]],
    [0, "Medium", "An aquarium starts with $128$ liters of water and drains at a constant rate of $6$ liters per minute. After how many minutes will there be $38$ liters remaining?", "15", ["Write the remaining volume as $128-6t$.", "Set $128-6t=38$ and solve $6t=90$ to get $t=15$."]],
    [3, "Medium", "In right triangle $ABC$, angle $C$ is a right angle, $AC=9$, and $AB=15$. What is $\\cos(A)$?", "3/5", ["Relative to angle $A$, $AC$ is adjacent and $AB$ is the hypotenuse.", "The cosine is $9/15=3/5$."], ["4/5","3/4","5/3"]],
    [1, "Medium", "The function $p(t)=180(0.8)^t$ gives the amount of a substance remaining after $t$ hours. What is the change in amount from $t=1$ to $t=2$?", "-28.8", ["Evaluate $p(1)=144$ and $p(2)=115.2$.", "The change is final minus initial, or $115.2-144=-28.8$."], ["-36","-20","28.8"]],
    [0, "Medium", "A system is given by $2x+y=17$ and $x-y=1$. What is the value of $x+y$?", "11", ["Add the equations to eliminate $y$. Then $3x=18$, so $x=6$.", "The second equation gives $y=5$. The sum is $11$."], ["5","6","12"]],
    [2, "Medium", "A line of best fit predicts a value of $53$ when $x=7$. The observed value at $x=7$ is $49$. What is the residual, defined as the observed value minus the predicted value?", "-4", ["The observed value is $49$ and the predicted value is $53$.", "Subtract in the stated order to get $49-53=-4$."]],
    [1, "Medium", "The graph of $y=(x-1)(x-9)$ is a parabola. What is the $x$-coordinate of its vertex?", "5", ["The $x$-intercepts are $1$ and $9$.", "The vertex lies on the axis of symmetry halfway between them, so its $x$-coordinate is $(1+9)/2=5$."], ["4","8","10"]],
    [3, "Medium", "A circle in the $xy$-plane is defined by $(x-4)^2+(y+3)^2=49$. What is the $y$-coordinate of the highest point on the circle?", "4", ["The circle has center $(4,-3)$ and radius $7$.", "The highest point lies $7$ units above the center, at $y=-3+7=4$."], ["-3","7","10"]],
    [0, "Hard", "A line passes through $(3,4)$ and $(k,16)$. Another line passes through $(0,0)$ and $(9,6)$. If the lines are parallel, what is $k$?", "21", ["The second line has slope $6/9=2/3$.", "Set $12/(k-3)=2/3$. Then $k-3=18$, so $k=21$."]],
    [1, "Hard", "The function $f$ is defined by $f(x)=x^2-10x+c$. The minimum value of $f$ is $-4$. What is $c$?", "21", ["Complete the square to write $f(x)=(x-5)^2+c-25$.", "The minimum occurs when the square is zero. Solve $c-25=-4$ to obtain $c=21$."], ["-29","9","29"]],
    [2, "Hard", "A test group of $60$ people has a median wait time of $12$ minutes. Exactly $5$ minutes are added to every wait time. How do the median and range of the new data set compare with those of the original?", "The median increases by $5$ and the range stays the same.", ["Adding the same number to every entry preserves the order and increases the middle value by $5$.", "The maximum and minimum both increase by $5$, so their difference is unchanged."], ["Both increase by $5$.", "The median is unchanged and the range increases by $5$.", "Both stay the same."]],
    [0, "Hard", "The equation $(k-2)x+8=3x+8$ has infinitely many solutions for which of the following values of $k$?", "5", ["After subtracting $3x+8$, the equation is $(k-5)x=0$.", "The equation holds for every $x$ precisely when $k-5=0$, so $k=5$."], ["2","3","4"]],
    [1, "Hard", "What is the positive solution of $\\frac{2}{x}+\\frac{3}{x+1}=1$?", "2+\\sqrt6", ["Multiply by $x(x+1)$ to obtain $2(x+1)+3x=x(x+1)$.", "Rearrange to $x^2-4x-2=0$. The quadratic formula gives $x=2\\pm\\sqrt6$.", "Only $2+\\sqrt6$ is positive, and it is in the domain."], ["2+\\sqrt2","4+\\sqrt6","\\sqrt6-2"]],
    [3, "Hard", "A sphere with radius $9$ has the same volume as a right circular cylinder with radius $6$. What is the height of the cylinder?", "27", ["The sphere’s volume is $\\frac43\\pi(9)^3=972\\pi$.", "The cylinder’s volume is $36\\pi h$. Setting the volumes equal gives $h=27$."], ["18","24","36"]],
    [1, "Hard", "The graph of $y=x^2-6x+2$ intersects the line $y=2x+2$ at two points. What is the sum of the $x$-coordinates of these points?", "8", ["Set the expressions equal and simplify to obtain $x^2-8x=0$.", "The roots from $x(x-8)=0$ are $0$ and $8$, so their sum is $8$."]],
    [0, "Hard", "A club pays $240$ dollars for a venue and $8$ dollars per attendee for supplies. Each attendee pays $20$ dollars. What is the smallest number of attendees needed for revenue to exceed total cost?", "21", ["Require $20n>240+8n$, or $12n>240$.", "This gives $n>20$, so the smallest whole number meeting the condition is $21$."], ["12","19","20"]],
    [1, "Hard", "The quadratic $q(x)=a(x-2)(x+6)$ passes through $(0,-24)$. What is the maximum or minimum value of $q(x)$ at its vertex?", "-32", ["Use $q(0)=-12a=-24$ to find $a=2$.", "The vertex is halfway between $2$ and $-6$, at $x=-2$. Evaluate $q(-2)=2(-4)(4)=-32$."]],
  ],
];

// Options containing prose are already formatted, while concise expressions use inline math.
function option(text: string) {
  return text.includes("$") || /\s[A-Za-z]{2,}/.test(text) ? text : `$${text}$`;
}

export const mockModules = banks.map((items, moduleIndex) => items.map((item, index): Question => {
  const [domain, difficulty, prompt, answer, explanation, distractors] = item;
  const common = { id: `mock-${moduleIndex + 1}-${index + 1}`, domain: domains[domain], difficulty, prompt, explanation };
  if (!distractors) return { ...common, type: "spr", answer };
  const position = (index * 7 + Math.floor(index / 4) + moduleIndex) % 4;
  const choices = distractors.map(option);
  choices.splice(position, 0, option(answer));
  return { ...common, type: "mcq", choices: choices as [string, string, string, string], answer: position };
}));


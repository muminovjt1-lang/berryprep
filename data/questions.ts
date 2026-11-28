import "server-only";
import { expandedQuestions } from "./expanded";
import type { Question } from "@/lib/question-types";

export const questions: Question[] = [
  {
    id: "alg-1", domain: "Algebra", difficulty: "Easy", type: "mcq",
    prompt: "If $3x + 7 = 22$, what is the value of $x$?",
    choices: ["$3$", "$5$", "$7$", "$9$"], answer: 1,
    explanation: ["Subtract $7$ from both sides to get $3x = 15$.", "Divide both sides by $3$ to get $x = 5$."],
  },
  {
    id: "alg-2", domain: "Algebra", difficulty: "Medium", type: "spr",
    prompt: "At a museum, adult tickets cost $12$ dollars each and student tickets cost $7$ dollars each. A group bought $18$ tickets for $161$ dollars. How many adult tickets did the group buy?",
    answer: "7",
    explanation: ["Let $a$ be the number of adult tickets. Then $18-a$ is the number of student tickets.", "Write the cost equation $12a+7(18-a)=161$.", "Simplify to $5a+126=161$. Then $5a=35$, so $a=7$."],
  },
  {
    id: "alg-3", domain: "Algebra", difficulty: "Hard", type: "mcq",
    prompt: "For what value of $k$ does the system shown have no solution?\n$$2x+ky=8$$\n$$6x+12y=30$$",
    choices: ["$2$", "$3$", "$4$", "$6$"], answer: 2,
    explanation: ["For the system to have no solution, the two lines must have proportional coefficients and different intercepts.", "Multiply the first equation by $3$ to match the coefficient of $x$. This gives $6x+3ky=24$.", "Set $3k=12$, so $k=4$. At this value the left sides match, but $24$ and $30$ are different, so no pair can satisfy both equations."],
  },
  {
    id: "adv-1", domain: "Advanced Math", difficulty: "Easy", type: "mcq",
    prompt: "Which expression is equivalent to $x^2+7x+12$?",
    choices: ["$(x+2)(x+6)$", "$(x+3)(x+4)$", "$(x-3)(x-4)$", "$(x+1)(x+12)$"], answer: 1,
    explanation: ["Find two numbers whose product is $12$ and whose sum is $7$.", "The numbers are $3$ and $4$, so the expression factors as $(x+3)(x+4)$."],
  },
  {
    id: "adv-2", domain: "Advanced Math", difficulty: "Medium", type: "mcq",
    prompt: "The function $f$ is defined by $f(x)=2(x-4)^2-18$. What is the distance between the two $x$-intercepts of the graph of $y=f(x)$?",
    choices: ["$3$", "$4$", "$6$", "$8$"], answer: 2,
    explanation: ["Set $f(x)=0$ and add $18$ to both sides. Dividing by $2$ gives $(x-4)^2=9$.", "Take both square roots. The equation $x-4=\\pm3$ gives $x=1$ and $x=7$.", "The distance on the $x$-axis is $7-1=6$."],
  },
  {
    id: "adv-3", domain: "Advanced Math", difficulty: "Hard", type: "spr",
    prompt: "The equation $\\sqrt{x+10}=x-2$ has exactly one real solution. What is that solution?",
    answer: "6",
    explanation: ["The square root is nonnegative, so any solution must satisfy $x\\ge2$.", "Squaring both sides gives $x+10=x^2-4x+4$, or $(x-6)(x+1)=0$.", "Only $6$ meets the restriction. Substitution gives $\\sqrt{16}=4$ and $6-2=4$."],
  },
  {
    id: "data-1", domain: "Problem-Solving & Data Analysis", difficulty: "Easy", type: "mcq",
    prompt: "A notebook originally cost $40$ dollars. The price was reduced by $15\\%$. What is the reduced price, in dollars?",
    choices: ["$6$", "$25$", "$34$", "$46$"], answer: 2,
    explanation: ["Write $15\\%$ as $0.15$ and multiply $40$ by $0.15$ to find the discount of $6$ dollars.", "Subtract the discount from the original price to get $40-6=34$ dollars."],
  },
  {
    id: "data-2", domain: "Problem-Solving & Data Analysis", difficulty: "Medium", type: "spr",
    prompt: "A sample of $8$ plants has a mean height of $15$ centimeters. An additional plant that is $24$ centimeters tall is added to the sample. What is the mean height, in centimeters, of the $9$ plants?",
    answer: "16",
    explanation: ["Multiply the initial mean by the number of plants to find the initial total height, $8(15)=120$ centimeters.", "Add the new plant’s height and divide by the new count. The mean is $\\frac{120+24}{9}=16$ centimeters."],
  },
  {
    id: "data-3", domain: "Problem-Solving & Data Analysis", difficulty: "Hard", type: "mcq",
    prompt: "In a random sample of $250$ students at a school, $145$ support adding a bike rack. Based on a confidence interval, the estimated percentage of all students at the school who support the proposal is $58\\%$, with a margin of error of $6$ percentage points. Which statement is supported by the interval?",
    choices: ["Exactly $58\\%$ of all students support the proposal.", "Between $52\\%$ and $64\\%$ is a plausible range for the population percentage.", "Between $52\\%$ and $64\\%$ of the sample supports the proposal, but the sample percentage is unknown.", "At least $64\\%$ of all students support the proposal."], answer: 1,
    explanation: ["Subtract and add the margin of error to the estimate. The endpoints are $58-6=52$ and $58+6=64$.", "The interval describes plausible values of the population percentage. The sample percentage is known exactly from the sample counts."],
  },
  {
    id: "geo-1", domain: "Geometry & Trigonometry", difficulty: "Easy", type: "mcq", diagram: "triangle",
    prompt: "In right triangle $ABC$, angle $B$ is a right angle, $AB=6$, and $BC=8$. What is the length of $AC$?",
    choices: ["$7$", "$10$", "$14$", "$100$"], answer: 1,
    explanation: ["$AC$ is the hypotenuse because it is opposite the right angle.", "By the Pythagorean theorem, $AC^2=6^2+8^2=100$. A length is positive, so $AC=10$."],
  },
  {
    id: "geo-2", domain: "Geometry & Trigonometry", difficulty: "Medium", type: "mcq", diagram: "circle",
    prompt: "The circle shown has a radius of $6$ and central angle $AOB$ of $120^\\circ$. What is the length of the minor arc $AB$?",
    choices: ["$2\\pi$", "$3\\pi$", "$4\\pi$", "$12\\pi$"], answer: 2,
    explanation: ["The angle represents $\\frac{120}{360}=\\frac13$ of a full rotation.", "The circumference is $2\\pi(6)=12\\pi$.", "Multiply the circumference by $\\frac13$ to get $4\\pi$."],
  },
  {
    id: "geo-3", domain: "Geometry & Trigonometry", difficulty: "Hard", type: "spr",
    prompt: "In right triangle $PQR$, angle $R$ is a right angle and $\\sin(P)=\\frac{5}{13}$. If $QR=15$, what is the length of $PR$?",
    answer: "36",
    explanation: ["$QR$ is opposite angle $P$, and $PQ$ is the hypotenuse. Thus $\\frac{15}{PQ}=\\frac5{13}$.", "Solve for the hypotenuse to obtain $PQ=39$.", "Use the Pythagorean theorem. $PR=\\sqrt{39^2-15^2}=\\sqrt{1296}=36$."],
  },
  {
    id: "skill-1-graph", domain: "Algebra", difficulty: "Medium", type: "mcq", diagram: "linear-graph",
    prompt: "The graph shows a line through $(0,1)$ and $(2,5)$. What is the slope of the line?",
    choices: ["$1/2$", "$1$", "$2$", "$4$"], answer: 2,
    explanation: ["The vertical change from the first marked point to the second is $5-1=4$.", "The horizontal change is $2-0=2$. Divide rise by run to obtain $4/2=2$."],
  },
  ...expandedQuestions,
];

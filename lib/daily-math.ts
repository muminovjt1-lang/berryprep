export const concepts = [
  ["A line’s rate of change", "Slope compares vertical and horizontal change.", "The slope between two points is $m=\\frac{y_2-y_1}{x_2-x_1}$. Keep the point order consistent in both differences."],
  ["A parabola’s vertex", "Find the high or low point before expanding.", "In $y=a(x-h)^2+k$, the vertex is $(h,k)$. The sign of $a$ tells you whether it opens up or down."],
  ["Independence in probability", "One outcome can leave the other unchanged.", "When events are independent, $P(A\\cap B)=P(A)P(B)$. In a draw without replacement, check whether the first draw changes the second probability."],
  ["A circle’s center", "Read the center from the shifted squares.", "In $(x-h)^2+(y-k)^2=r^2$, the center is $(h,k)$ and the radius is $r$. Remember to take the square root of the right side."],
  ["Similarity and area", "Areas change faster than lengths.", "If corresponding sides share a ratio of $k:1$, corresponding areas share a ratio of $k^2:1$."],
  ["The discriminant", "Count real roots before you solve.", "For $ax^2+bx+c=0$, evaluate $b^2-4ac$. A positive value gives two distinct real roots, zero gives one, and a negative value gives none."],
] as const;

export const formulaCards = [
  { name: "Slope", formula: "$m=\\frac{y_2-y_1}{x_2-x_1}$", prompt: "What is the slope through $(1,2)$ and $(3,8)$?", choices: ["2", "3", "6"], answer: 1 },
  { name: "Percent change", formula: "$\\frac{\\text{new}-\\text{old}}{\\text{old}}\\times100\\%$", prompt: "A price rises from 40 to 50 dollars. What is the percent increase?", choices: ["20%", "25%", "40%"], answer: 1 },
  { name: "Triangle area", formula: "$A=\\frac12bh$", prompt: "What is the area of a triangle with base 8 and height 3?", choices: ["12", "24", "11"], answer: 0 },
  { name: "Circle circumference", formula: "$C=2\\pi r$", prompt: "What is the circumference of a circle with radius 3?", choices: ["$3\\pi$", "$9\\pi$", "$6\\pi$"], answer: 2 },
  { name: "Distance formula", formula: "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$", prompt: "How far apart are $(0,0)$ and $(6,8)$?", choices: ["14", "10", "7"], answer: 1 },
  { name: "Mean", formula: "$\\bar{x}=\\frac{\\text{sum}}{\\text{count}}$", prompt: "What is the mean of 4, 5, and 12?", choices: ["7", "6", "8"], answer: 0 },
  { name: "Complement probability", formula: "$P(A^c)=1-P(A)$", prompt: "If a team wins with probability 0.7, what is the probability it does not win?", choices: ["0.7", "0.07", "0.3"], answer: 2 },
  { name: "Exponent product rule", formula: "$x^a\\cdot x^b=x^{a+b}$", prompt: "What is the exponent in $x^4\\cdot x^3$?", choices: ["7", "12", "1"], answer: 0 },
  { name: "Cylinder volume", formula: "$V=\\pi r^2h$", prompt: "Find the volume when the radius is 2 and the height is 5.", choices: ["$10\\pi$", "$20\\pi$", "$25\\pi$"], answer: 1 },
  { name: "Midpoint", formula: "$M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$", prompt: "What is the midpoint of $(2,3)$ and $(6,7)$?", choices: ["$(2,2)$", "$(8,10)$", "$(4,5)$"], answer: 2 },
] as const;

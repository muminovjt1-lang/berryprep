begin;
set local standard_conforming_strings = on;

insert into berry_private.mathbook_source_items (source_id, canonical_question_id, edition, source_page, source_item, subtopic, domain, exam_month, exam_year, source_exam_label, answer_key, extracted_text, crop_path, fingerprint, status)
values
  ('book-v2-p217-82', 'book-v2-p217-82', 'Mathbook v2.0', 217, 82, 'Quadratics', 'Advanced Math', 8, 2024, 'August US 2024', 'A', 'p(x) = 2x2 + 20x + 15
What is the minimum value of the given
function?
A) −35
B) −15
C) −5
D) 15', '/mathbook-items/book-v2-p217-82.webp', '2a17c66a95413054790b4304415a68618cca613e679294c14af78c8e763e405a', 'ready'),
  ('book-v2-p218-83', 'book-v2-p218-83', 'Mathbook v2.0', 218, 83, 'Quadratics', 'Advanced Math', 8, 2024, 'August US 2024', 'D', 'x + 47 = y
(x + 47)2 = y
A solution to the given system of equations
is (x, y). What is a possible value of x?
A) 47
B) 1
C) 0
D) -47', '/mathbook-items/book-v2-p218-83.webp', '00fd9a771d9084883d44b5b92477298ab3a23c68a51cc537ff98b0c4bac115f3', 'ready'),
  ('book-v2-p218-84', 'book-v2-p216-75', 'Mathbook v2.0', 218, 84, 'Quadratics', 'Advanced Math', 8, 2024, 'August US 2024', '391', 'The function g is defined by
g(x) = (x + 17)(t −x),
where t is a constant. In the xy-plane, the
graph of y = g(x) passes through the point
(23,0). What is the value of g(0)?', '/mathbook-items/book-v2-p218-84.webp', 'da4e20788a3c2452513749d714fe4592194c8fae46a7236bac972da94c33982f', 'duplicate'),
  ('book-v2-p218-85', 'book-v2-p218-85', 'Mathbook v2.0', 218, 85, 'Quadratics', 'Advanced Math', 8, 2024, 'August US 2024', 'B', '(x + 81)2 = 256
How many distinct real solutions does the
given equation have?
A) Exactly one
B) Exactly two
C) Infinitely many
D) Zero', '/mathbook-items/book-v2-p218-85.webp', '635bb0e9a9547985552d87d144fcffd94b7fe76df32f6e297c6fe114cb7211f0', 'ready'),
  ('book-v2-p218-86', null, 'Mathbook v2.0', 218, 86, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '5 or 6', '(2x −7)2 −8(2x −7) + 15 = 0
What is a solution to the given equation?', '/mathbook-items/book-v2-p218-86.webp', '6615b38602a6196c065a774e4cb747499021145afb4bffcaa0c04a345433f3db', 'needs_review'),
  ('book-v2-p218-87', 'book-v2-p218-87', 'Mathbook v2.0', 218, 87, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', 'A', 'The function f(x) is defined by
f(x) = 10x2 −38x −150.
What is the value of f(0)?
A) -150
B) -38
C) 0
D) 10', '/mathbook-items/book-v2-p218-87.webp', '6df8374957cb2cea18d0dab08b8519215a81d718a19f8b120125e0783a29e2ac', 'ready'),
  ('book-v2-p218-88', 'book-v2-p218-88', 'Mathbook v2.0', 218, 88, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', 'A', 'An object is launched into the air from
ground level.
According to a quadratic
model,
2.1 seconds after the object is
launched, it reaches its maximum height
of 70.56 feet above ground level.
Which
equation represents this model, where f(t)
is the object’s height, in feet, above ground
level t seconds after it was launched?
A) f(t) = −16(t −2.1)2 + 70.56
B) f(t) = 16(t + 2.1)2 + 70.56
C) f(t) = −16(t + 2.1) + 70.56
D) f(t) = (t −2.1)2 + 70.56', '/mathbook-items/book-v2-p218-88.webp', '5a391d5f4d8c63687ab9280c34a05c927a4ce8da888a6bfa32b3e41c597a80b2', 'ready'),
  ('book-v2-p219-89', 'book-v2-p219-89', 'Mathbook v2.0', 219, 89, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', 'C', 'f(x) = 5x2 + 60x + 181
The function g is defined by g(x) = f(x+8).
What is the minimum value of g(x)?
A) −14
B) −6
C) 1
D) 9', '/mathbook-items/book-v2-p219-89.webp', '2897407b61ef938bba9259013c63dd1f53e828fc59852851cfc603fc85540f75', 'ready'),
  ('book-v2-p219-90', 'book-v2-p219-90', 'Mathbook v2.0', 219, 90, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '15', '−2x2 + bx −32 = 0
In the given equation, b is a positive integer.
The equation has no real solution. What is
the largest possible value of b?', '/mathbook-items/book-v2-p219-90.webp', '662e8996aa415c2662961e83065b70fa6246ae2b165090d68d8eb455e01416e2', 'ready'),
  ('book-v2-p219-91', 'book-v2-p219-91', 'Mathbook v2.0', 219, 91, 'Quadratics', 'Advanced Math', 10, 2024, 'October 2024', 'B', 'r(t) = 55t −2t2
The function r is defined by the given equa-
tion.
The function s is defined by s(t) =
r(t) + 1.
Which expression represents the
maximum value of s(t)?
A) 1 +
 55
2
2
B) 1 + 2
 55
4
2
C) 1 −2
 55
4
2
D) 1 −
 55
2
2', '/mathbook-items/book-v2-p219-91.webp', '74248577d72271ecd7e550fda9e0b95287d47b069ef670f6f1e868cfb9ca30cb', 'ready'),
  ('book-v2-p219-92', 'book-v2-p219-92', 'Mathbook v2.0', 219, 92, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '-19', '1
cx = x
76 + 1
c
In the given equation, c is a constant. If the
equation has exactly one solution, what is
the value of c?', '/mathbook-items/book-v2-p219-92.webp', '5a8dbeb2ab23052ed099a2bb9fab7c4fbde2aae77bb5d178f725c982392673b7', 'ready'),
  ('book-v2-p219-93', 'book-v2-p219-93', 'Mathbook v2.0', 219, 93, 'Quadratics', 'Advanced Math', 10, 2024, 'October 2024', 'A', 'y = 0.25x2 −6.5x
The equation gives the estimated stock price
y, in dollars, for a certain company x days
after the company went public, where 0 ≤
x ≤20. Which statement is the best inter-
pretation of (x, y) = (1, 58) in this context?
A) 1 day after the company went public,
the company’s estimated stock price is
$58.
B) 58 days after the company went public,
the company’s estimated stock price is
$1.
C) The company’s estimated stock price
increased $58 every day after the com-
pany went public.
D) The company’s estimated stock price
increased $1 every 58 days after the
company went public.', '/mathbook-items/book-v2-p219-93.webp', '2b1460e2b37f86748426b2e4297665e99d78add7405cad1a709972bc35535eae', 'ready'),
  ('book-v2-p219-94', 'book-v2-p219-94', 'Mathbook v2.0', 219, 94, 'Quadratics', 'Advanced Math', 10, 2024, 'October 2024', '5', 'x2 −5x −24 = 0
What is the sum of the solutions to the given
equation?', '/mathbook-items/book-v2-p219-94.webp', 'f0c7cd0238df6e2cf1dcd7f7db00d56a9428893c3c37ed7afb42c1ef85359cf2', 'ready'),
  ('book-v2-p220-95', 'book-v2-p220-95', 'Mathbook v2.0', 220, 95, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '6', 'f(x) = −(x −6)2 + 4
The function f is defined by the given equa-
tion. For what value of x does f(x) reach
its maximum?', '/mathbook-items/book-v2-p220-95.webp', '319ebced13d15ab6ea0d2017a0e43ec58b92c3b966f5bc1aaa4858f4860c7623', 'ready'),
  ('book-v2-p220-96', 'book-v2-p220-96', 'Mathbook v2.0', 220, 96, 'Quadratics', 'Advanced Math', 10, 2024, 'October 2024', '-12', 'Function f is a quadratic function where
f(−20) = 0 and f(−4) = 0. The graph of
y = f(x) in the xy-plane has a vertex at
(r, −64). What is the value of r?', '/mathbook-items/book-v2-p220-96.webp', 'f1ff531b53e25b68820f7c9949f3002df479d3afbfbc9d0def9e9e16fd863a51', 'ready'),
  ('book-v2-p220-97', 'book-v2-p220-97', 'Mathbook v2.0', 220, 97, 'Quadratics', 'Advanced Math', 10, 2024, 'October 2024', 'C', 'The function f gives the product of a num-
ber, x, and a number that is 91 more than
x. Which equation defines f?
A) f(x) = −x2 + x + 91
B) f(x) = x2 + 91
C) f(x) = x2 + 91x
D) f(x) = x2 + 91x + 91', '/mathbook-items/book-v2-p220-97.webp', '8c7036ea11e38619f6e304555592160f3555cdc5606f34cf5a2d183592b8b648', 'ready'),
  ('book-v2-p220-98', 'book-v2-p220-98', 'Mathbook v2.0', 220, 98, 'Quadratics', 'Advanced Math', 10, 2024, 'October 2024', 'A', 'y = 2x2 −15x + 23
y = x + a
In the given system of equations, a is a con-
stant. The graphs of the equations in the
given system intersect at exactly one point,
(x, y), in the xy-plane. What is the value of
x?
A) −9
B) −4
C) 4
D) 9', '/mathbook-items/book-v2-p220-98.webp', '79f9cd9e7ce60603dd422776fe656c7fdcfc5b6a8e1c01f9826d534aba18754b', 'ready'),
  ('book-v2-p220-99', 'book-v2-p220-99', 'Mathbook v2.0', 220, 99, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '17', 'x(x −15) = 34
What is the positive solution to the given
equation?', '/mathbook-items/book-v2-p220-99.webp', '796fa1269458b350434c2f4d8f7bad8940670969a9ded63998775eda349fc6de', 'ready'),
  ('book-v2-p220-100', 'book-v2-p220-100', 'Mathbook v2.0', 220, 100, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', 'C', 'x2 −100 = 0
How many distinct real solutions does this
given equation have?
A) Zero
B) Exactly one
C) Exactly two
D) Infinitely many', '/mathbook-items/book-v2-p220-100.webp', '1c0166d2c3e1a9e95d7258a7269820e2538da8147be26a430bae18cde17ad8a4', 'ready'),
  ('book-v2-p221-101', 'book-v2-p221-101', 'Mathbook v2.0', 221, 101, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', 'D', 'x
(x −1)(x + 1) = 81
56x
Which of the following is a solution to the
given equation?
A)
1
5
B)
9
25
C) 1
D)
9
5', '/mathbook-items/book-v2-p221-101.webp', '0b8dd46063a7d9fe6c8e1f1a0ee2c7f27417265cb2ed72299db9ffc4fc12019b', 'ready'),
  ('book-v2-p221-102', 'book-v2-p221-102', 'Mathbook v2.0', 221, 102, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '188.5', 'x(9x −2a) + b(9x −2a) −(x + b) = 0
In the given equation, a and b are positive
constants. A solution to the given equation
is x = 42. What is the value of a?', '/mathbook-items/book-v2-p221-102.webp', 'e38727a23dec9a1357265f9c62d87460236d95c6542de89b22c3b888103685f4', 'ready'),
  ('book-v2-p221-103', 'book-v2-p221-103', 'Mathbook v2.0', 221, 103, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '26', '3w2 + 11w −c = 0
In the given equation, c is a constant.
A
solution to the given equation is −11+
√
433
6
.
What is the value of c?', '/mathbook-items/book-v2-p221-103.webp', '763ce90998ce4f30157d1ca2e3af12eb5353caa159e5e70234a8e64dc102a4e2', 'ready'),
  ('book-v2-p221-104', 'book-v2-p221-104', 'Mathbook v2.0', 221, 104, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '13/4', 'The function f is defined by
f(x) = 3(1
4 −x)2 + 13
4 .
What is the value of f(1', '/mathbook-items/book-v2-p221-104.webp', 'be5e55d165314a42512d372d936085e9e6dd988063db4321234cb1934caffed5', 'ready'),
  ('book-v2-p221-105', 'book-v2-p221-105', 'Mathbook v2.0', 221, 105, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '99', 'f(x) = −16x2 + 99
The function f gives the estimated height,
in feet, of an acorn x seconds after the acorn
fell from a tree. Based on the function, what
is the estimated height, in feet, of an acorn
before it fell from the tree?', '/mathbook-items/book-v2-p221-105.webp', '8f4e56d6661877d55efdb46f3d3819c6fb6824fca3d10c10d9b7b44ff04c2a91', 'ready'),
  ('book-v2-p221-106', 'book-v2-p221-106', 'Mathbook v2.0', 221, 106, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', 'B', 'The variable x and y have quadratic re-
lationship. Wheen x = 0, y = 45. When
x = 6, y = 81. When x = 15, y = 0. Which
equation represents this relationship?
A) y = x2 −18x + 45
B) y = −x2 + 12x + 45
C) y = x2 + 45
D) y = −3x2 −48x + 45', '/mathbook-items/book-v2-p221-106.webp', '188f10b5c316b5263091171da2746943ab1e113f5c89878d1ba6fb7e1b877777', 'ready'),
  ('book-v2-p221-107', 'book-v2-p221-107', 'Mathbook v2.0', 221, 107, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', 'D', '1
x +
1
x −3 =
6
x2 −3x
What are all the solution to the given equa-
tion?
A) -1 and 6
B) 0 and 3
C) 3
D)
9', '/mathbook-items/book-v2-p221-107.webp', '7f3a62eb18d6d4ef238eb014dc5b85a7e7f1add86b246192f538f242e5b9fad6', 'ready'),
  ('book-v2-p222-108', 'book-v2-p222-108', 'Mathbook v2.0', 222, 108, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', 'B', 'x2 −2x −18 = 0
One solution to the given equation can be
written as 1 +
√
k, where k is a constant.
What is the value of k?
A) 17
B) 19
C) 38
D) 76', '/mathbook-items/book-v2-p222-108.webp', 'd043d534339eef1852e09bb362e2e8a4daf30d42cf91f5b6eb3ca0c1d006404d', 'ready'),
  ('book-v2-p222-109', 'book-v2-p222-109', 'Mathbook v2.0', 222, 109, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '70875', 'For a certain type of rope, the equation
y = 900ax2, where a is a constant, gives the
estimated breaking strength y, in pounds,
of a rope with a circumference of x inches.
Based on this equation, if a rope of this type
has a circumference of 2.75 inches, it has
an estimated breaking strength of 9, 528.75
pounds.
What is the estimated breaking
strength, in pounds, of a rope of this type
that has a circumference of 7.50 inches?', '/mathbook-items/book-v2-p222-109.webp', '278021ee93b3fb34a1b0d824035669b7700c00c3c628abd184ed830ac181e51b', 'ready'),
  ('book-v2-p222-110', 'book-v2-p222-110', 'Mathbook v2.0', 222, 110, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', '-27', '4x2 + 21 = 48 + r
In the given equation, r is a constant.
The equation has exactly one real solution.
What is the value of r?', '/mathbook-items/book-v2-p222-110.webp', '5f72d97c2dba272b888795614fbab898f67433e71c3c9858a473df1828508a88', 'ready'),
  ('book-v2-p222-111', null, 'Mathbook v2.0', 222, 111, 'Quadratics', 'Advanced Math', 10, 2024, 'October US 2024', 'A', 'The function f is defined by
f(x) = ax2 + bx + c,
where a, b, and c are constants. The graph
of y = f(x) in the xy-plane passes through
the points (10, 0) and (−5, 0). If a is an in-
teger greater than 1, which of the following
could be the value of a + b?
A) -8
A) -4
A) 5
A) 6', '/mathbook-items/book-v2-p222-111.webp', 'e44104dfdea3d5371782ebfe6c7f4fa89f5f25dec6b2053e3d15d1281b50cc68', 'needs_review'),
  ('book-v2-p222-112', 'book-v2-p222-112', 'Mathbook v2.0', 222, 112, 'Quadratics', 'Advanced Math', 11, 2024, 'November 2024', '-196', 'f(x) = (2x −20)(2x + 8)
What is the minimum value of the given
function?', '/mathbook-items/book-v2-p222-112.webp', 'cacbddcd14c5d2d78fb8d951ded4aa46c6238f99e6f0327474e5109c55adbd5b', 'ready'),
  ('book-v2-p222-113', 'book-v2-p222-113', 'Mathbook v2.0', 222, 113, 'Quadratics', 'Advanced Math', 11, 2024, 'November 2024', 'C', 'Which expression is equivalent to
(w + 7)(3w −10)?
A) 4w2 −3w −3
B) 4w2 + 10w −3
C) 3w2 + 11w −70
D) 3w2 + 21w −70', '/mathbook-items/book-v2-p222-113.webp', '4713d9a8a74718eeff1644a94720c95dbb5a4fbc66aa8e0aa3cdac406197ce2f', 'ready'),
  ('book-v2-p223-114', 'book-v2-p223-114', 'Mathbook v2.0', 223, 114, 'Quadratics', 'Advanced Math', 11, 2024, 'November 2024', 'D', 'If
(1
2x −33
2 )2 −64 = 0,
what is the value of (x −33)2?
A) 8
B) 33
C) 128
D) 256', '/mathbook-items/book-v2-p223-114.webp', 'ed0ce2ec41b42f44d453d5d8783dbe8677b0578f7285d8182c9cb51df3baa4d6', 'ready'),
  ('book-v2-p223-115', 'book-v2-p223-115', 'Mathbook v2.0', 223, 115, 'Quadratics', 'Advanced Math', 11, 2024, 'November 2024', 'A', 'Which expression is equivalent to
(x + 8)2 + 14(x + 8) + 49?
A) (x + 15)2
B) (x + 7)2
C) 8(x + 7)2
D) 7(x + 8)2', '/mathbook-items/book-v2-p223-115.webp', 'd1ea040a1ab043671773396168c2e9ccf39bcbec566411bcd91af7fd144b9f39', 'ready'),
  ('book-v2-p223-116', 'book-v2-p223-116', 'Mathbook v2.0', 223, 116, 'Quadratics', 'Advanced Math', 11, 2024, 'November 2024', 'D', '2x2 −12x −13 = 0
One solution to the given equation can be
written as h −1
2
√
k, where h and k are inte-
ger constants. What is the value of h + k?
A) 13
B) 14
C) 31
D) 65', '/mathbook-items/book-v2-p223-116.webp', 'e777ebc701ef6818196381745b238dca8aec072d33ddfc21ae3b563be9587084', 'ready'),
  ('book-v2-p223-117', 'book-v2-p223-117', 'Mathbook v2.0', 223, 117, 'Quadratics', 'Advanced Math', 11, 2024, 'November 2024', 'A', 'The function f(x) =
1
9(x −6)2 + 3 gives
a toy car’s height above the ground f(x), in
inches, x seconds after it started
moving on an elevated track, where
0 ≤x ≤10. Which of the following is the
best interpretation of the vertex of the graph
of y = f(x) in the xy plane?
A) The toy car’s minimum height was 3
inches above the ground.
B) The toy car’s minimum height was 6
inches above the ground.
C) The toy car’s height was 3 inches above
the ground when it started moving.
D) The toy car’s height was 6 inches above
the ground when it started moving.', '/mathbook-items/book-v2-p223-117.webp', 'bf09b8bc8ff69537de1e73e086e799f5de653420ed5e84853d73f0f7c1e6efe2', 'ready'),
  ('book-v2-p223-118', 'book-v2-p223-118', 'Mathbook v2.0', 223, 118, 'Quadratics', 'Advanced Math', 11, 2024, 'November 2024', '-37', '1
cx =
x
148 + 1
c
In the given equation, c is a constant. If the
equation has only one solution, what is the
value of c?', '/mathbook-items/book-v2-p223-118.webp', 'd18110dfd839709195dcf439b4904377a2c911dc523f04b432700c006c7b8e84', 'ready'),
  ('book-v2-p223-119', 'book-v2-p223-119', 'Mathbook v2.0', 223, 119, 'Quadratics', 'Advanced Math', 11, 2024, 'November US 2024', '40', 'x2 = (40)(40)
What is the positive solution to the given
equation?', '/mathbook-items/book-v2-p223-119.webp', '8d582af34cc5e63d170edb37f2e46d739afd5999c8f810c5d6e72e1c4854a8d3', 'ready'),
  ('book-v2-p224-120', 'book-v2-p224-120', 'Mathbook v2.0', 224, 120, 'Quadratics', 'Advanced Math', 11, 2024, 'November US 2024', '8', 'y = 4x + 12
y = (x + 2)2
A solution to the given system of equation
is (x, y). What is the value of x2?', '/mathbook-items/book-v2-p224-120.webp', '64f5efaaa6f82ee82315923a62e87efef35d11d8052f235648f35783913efda0', 'ready'),
  ('book-v2-p224-121', 'book-v2-p224-121', 'Mathbook v2.0', 224, 121, 'Quadratics', 'Advanced Math', 11, 2024, 'November US 2024', '49', 'x(kx −40) = −8
In the given equation, k is an integer con-
stant. If the equation has two distinct real
solutions, what is the greatest possible value
of k?', '/mathbook-items/book-v2-p224-121.webp', '2edbd95717e7302a48354272faf51de8db461850861f8a7d55784a5adaff87ed', 'ready'),
  ('book-v2-p224-122', 'book-v2-p224-122', 'Mathbook v2.0', 224, 122, 'Quadratics', 'Advanced Math', 11, 2024, 'November US 2024', 'C', 'f(x) = −9x2 + 113x
The function f models the depth below sea
level, in meters, of a certain seal x minutes
after the seal dives into the water. What is
the best interpretation of f(2) = 190 in this
context?
A) 190 minutes after the seal dives into the
water, its estimated depth is 2 meters
below sea level.
B) The seal reaches an estimated maxi-
mum depth of 190 meters below sea
level.
C) 2 minutes after the seal dives into the
water, its estimated depth is 190 me-
ters below the sea level
D) Approximately 2 minutes after diving
into the water, the seal returns to sea
level.', '/mathbook-items/book-v2-p224-122.webp', 'f657113684fc500b27d55b2e8211f7c0d26a7f78f9d280cc70246691b0ab0ede', 'ready'),
  ('book-v2-p224-123', 'book-v2-p224-123', 'Mathbook v2.0', 224, 123, 'Quadratics', 'Advanced Math', 11, 2024, 'November US 2024', 'D', 'Which expression is equivalent to
(x2 + 11)2 + (x −8)(x + 8)
A) x4 + x2 + 185
B) x4 + 12x2 + 121
C) x4 + 23x2 −53
D) x4 + 23x2 + 57', '/mathbook-items/book-v2-p224-123.webp', '3676a00905fc47012e9c44a747cc2ee6d4e7e6e8df15e9f77e4592d5bef9b222', 'ready'),
  ('book-v2-p224-124', 'book-v2-p224-124', 'Mathbook v2.0', 224, 124, 'Quadratics', 'Advanced Math', 11, 2024, 'November US 2024', 'C', 'x2 + 2x = 72
What is one of the solutions to the given
equation?
A) 1 +
√
73
B) 1 +
√
71
C) −1 +
√
73
D) −1 +
√
71', '/mathbook-items/book-v2-p224-124.webp', 'f2c48d26478b8f9c93652c2343be1dbc68d979715e7f2631cfcc574c96a31adf', 'ready'),
  ('book-v2-p224-125', 'book-v2-p224-125', 'Mathbook v2.0', 224, 125, 'Quadratics', 'Advanced Math', 11, 2024, 'November US 2024', '127', '√
k −x = 32 −x
In the given equation, k is a constant.
The equation has exactly one real solution.
What is the minimum possible value of 4k?', '/mathbook-items/book-v2-p224-125.webp', '6d3a11fb434ae0e37fbe5c6e63429962f2fc89399585a4bc80249147668c9467', 'ready'),
  ('book-v2-p225-126', 'book-v2-p225-126', 'Mathbook v2.0', 225, 126, 'Quadratics', 'Advanced Math', 11, 2024, 'November US 2024', 'D', 'Which of the following expressions has a
factor of x + 2b, where b is a positive integer
constant?
A) 3x2 + 7x + 14b
B) 3x2 + 16x + 14b
C) 3x2 + 18x + 14b
D) 3x2 + 25x + 14b', '/mathbook-items/book-v2-p225-126.webp', 'cd97ce4e584b4cf22893ef54661ead4f2f2d1ce1005ad54d40e026c169a395e7', 'ready'),
  ('book-v2-p225-127', null, 'Mathbook v2.0', 225, 127, 'Quadratics', 'Advanced Math', 11, 2024, 'November US 2024', 'A', '2
4
6
8
10
12
14
−1
1
2
3
4
5
6
7
8
9
10
O
x
y
The graph of a system of a linear equation
and a quadratic equation is shown. A so-
lution to the system is (x, y).
What is a
possible value of x?
A) 4
B) 5
C) 6.4
C) 7', '/mathbook-items/book-v2-p225-127.webp', 'be0bdd16856d355db746ba70711e7fbf9dc3584b865932a0e32850cac0ea2d8e', 'needs_review'),
  ('book-v2-p225-128', 'book-v2-p225-128', 'Mathbook v2.0', 225, 128, 'Quadratics', 'Advanced Math', 12, 2024, 'December US 2024', 'A', 'Which expression is equivalent to
13(x2 −7)?
A) 13x2 −91
B) 13x2 −20
C) 13x2 −7
D) 13x2 + 6', '/mathbook-items/book-v2-p225-128.webp', '0889e8490d8924e52aa0df0396e2c13b0e87d1639fbfcf6bbdac9ab79c9d8599', 'ready'),
  ('book-v2-p225-129', 'book-v2-p225-129', 'Mathbook v2.0', 225, 129, 'Quadratics', 'Advanced Math', 12, 2024, 'December US 2024', 'D', '−(3x −7)2 = p + 16
In the equation, p is an integer constant.
The equation has no real solution.
What
is the least possible value of p?
A) -18
B) -17
C) -16
D) -15', '/mathbook-items/book-v2-p225-129.webp', '50a2c094a6a3d7a44aace5efc0486295257f8e02b7b309d93e721cedab8f5cbd', 'ready'),
  ('book-v2-p225-130', 'book-v2-p225-130', 'Mathbook v2.0', 225, 130, 'Quadratics', 'Advanced Math', 12, 2024, 'December US 2024', 'D', 'Which quadratic equation has no real so-
lution?
A) −2x2 = 0
B) −2x2 + 2 = 0
C) −2x2 + 2x = 0
D) −2x2 + 2x −2 = 0', '/mathbook-items/book-v2-p225-130.webp', '651084045d21cfc7c77a5aafb058c53390684786452519e700a577ed479e65e6', 'ready'),
  ('book-v2-p226-131', 'book-v2-p226-131', 'Mathbook v2.0', 226, 131, 'Quadratics', 'Advanced Math', 12, 2024, 'December 2024', '1/21', '21x2 + (21s + r)x + rs = 0
In the given equation, r and s are positive
constants. The product of the solutions to
the given equation is krs, where k is a con-
stant. What is the value of k?', '/mathbook-items/book-v2-p226-131.webp', '7d77f53f8a46675111952a1e885c96317ccf0fe936dfc017ee8db786800dacbd', 'ready'),
  ('book-v2-p226-132', 'book-v2-p226-132', 'Mathbook v2.0', 226, 132, 'Quadratics', 'Advanced Math', 12, 2024, 'December 2024', 'A', '−16(5x −3)2 + 4(5x −2)2
The given expression can be rewritten as
a
4x2+ b
4x+ c
4, where a, b, and c are constants.
What is the value of a + b + c?
A) −112
B) −56
C) −28
D) −7', '/mathbook-items/book-v2-p226-132.webp', '53b92b9f5795ae7f73f3558961d81c6fd228a886f96cd7794f4ac9fd8a4a1436', 'ready'),
  ('book-v2-p226-133', 'book-v2-p226-133', 'Mathbook v2.0', 226, 133, 'Quadratics', 'Advanced Math', 12, 2024, 'December 2024', 'A', '−3
−2
−1
1
2
3
−2
2
4
6
8
10
12
14
(-1,4)
x
y
The graph of a system of a linear equation
and a quadratic equation is shown. Which
of the following is a solution (x, y) to the
system?
A) (−1, 4)
B) (0, 0)
C) (0, 9)
D)', '/mathbook-items/book-v2-p226-133.webp', '4323a409b86abc4b527c740a50a84c05303adfda1f8735a53868a97f6a3cf5d8', 'ready'),
  ('book-v2-p226-134', 'book-v2-p226-134', 'Mathbook v2.0', 226, 134, 'Quadratics', 'Advanced Math', 12, 2024, 'December US 2024', '9', '11x + 5, where 11x + 5 > 0?', '/mathbook-items/book-v2-p226-134.webp', '04d0227dc2913ffbd8a565da1766603eeeb2be01c0f5f24014483816254887b4', 'ready'),
  ('book-v2-p226-135', 'book-v2-p226-135', 'Mathbook v2.0', 226, 135, 'Quadratics', 'Advanced Math', 12, 2024, 'December 2024', 'D', 'The function f is defined by f(x) = 4x2.
What is the value of f(11)?
A) 44
B) 52
C) 88
D) 484', '/mathbook-items/book-v2-p226-135.webp', '2bdf5e5db70afcf14ebcf7bb6515067dc00e4a13e469fd68b869c111c949328d', 'ready'),
  ('book-v2-p226-136', 'book-v2-p226-136', 'Mathbook v2.0', 226, 136, 'Quadratics', 'Advanced Math', 12, 2024, 'December 2024', 'C', 'Which expression is equivalent to
2(x −3
2)(x + 14)?
A) x2 + 25x −21
B) 2x2 + 11x −21
C) 2x2 + 25x −42
D) 2x2 −42', '/mathbook-items/book-v2-p226-136.webp', 'd340ea89d9f09da002a0fe5a1f486298dd505d35e29a65a790723f68b3a092fe', 'ready'),
  ('book-v2-p227-137', 'book-v2-p227-137', 'Mathbook v2.0', 227, 137, 'Quadratics', 'Advanced Math', 12, 2024, 'December 2024', 'C', '−8x(x + 9) = 40
One solution to the given equation can be
written as x = −s+
√
t
2 , where s and t are
positive integers. What is the value of s
t?
A)
9
101
B)
9
76
C)
9
61
D)
18
61', '/mathbook-items/book-v2-p227-137.webp', '79245d320deb318ebf9cd227233ccdfd708764c96eb5984daba1dd87cd724184', 'ready'),
  ('book-v2-p227-138', 'book-v2-p227-138', 'Mathbook v2.0', 227, 138, 'Quadratics', 'Advanced Math', 12, 2024, 'December 2024', '1456', 'A quadratic function models the height, in
feet, of an object above the ground in terms
of the time, in seconds, after the object was
launched. According to the model, the ob-
ject was launched from a height of 0 feet and
reached its maximum height of 1,600 feet 10
seconds after it was launched. Based on the
model, what was the height, in feet, of the
object 7 seconds after it was launched?', '/mathbook-items/book-v2-p227-138.webp', '7d624aff29c7c47a7e2834ad2dce3807489359d5a6a2eed47949cc0e5e23c13a', 'ready'),
  ('book-v2-p227-139', 'book-v2-p227-139', 'Mathbook v2.0', 227, 139, 'Quadratics', 'Advanced Math', 12, 2024, 'December 2024', '-35/4', '(x −k)2 = (k −4a)(x −k)
In the given equation, a and k are constants,
where k > 4a. The sum of the solutions to
the equation is 3k + 35. What is the value
of a?', '/mathbook-items/book-v2-p227-139.webp', '93ee4c0de6991bed1ea2a202cb5c7f070f1061e2dd86b30b53e1c5e45cd03efd', 'ready'),
  ('book-v2-p227-140', 'book-v2-p227-140', 'Mathbook v2.0', 227, 140, 'Quadratics', 'Advanced Math', 3, 2025, 'March 2025', '6', 'x + 7 = 13
y = 5x2 + 5
At what point (x, y) do the graphs of the
equations in the given systems intersect?', '/mathbook-items/book-v2-p227-140.webp', 'b06c3d245290226dd9e77807796efdadd9e5269fd77f453ce0d07714e706a912', 'ready'),
  ('book-v2-p227-141', 'book-v2-p227-141', 'Mathbook v2.0', 227, 141, 'Quadratics', 'Advanced Math', 3, 2025, 'March 2025', 'D', 'x(x + 4) −140 = 3x(x −10)
What is the sum of the solutions to the given
equation?
A) 6
B) 10
C) 14
D) 17', '/mathbook-items/book-v2-p227-141.webp', 'edad00c0530c8684414270ccc7333b8a98c3eeb3063f0fb6f850f2a0ceb3d278', 'ready'),
  ('book-v2-p227-142', 'book-v2-p227-142', 'Mathbook v2.0', 227, 142, 'Quadratics', 'Advanced Math', 3, 2025, 'March 2025', 'C', '−3x2 −7x + 1 = 0
What is the greatest solution to the given
equation?
A) −7
3 +
√
61
3
B) −7
3 −
√
61
3
C) −7
6 +
√
61
6
D) −7
√
61', '/mathbook-items/book-v2-p227-142.webp', '10cdcd4f37c8bc1b08608c8938353a85a5af573a8894f5c61a3a7aeff0cd62a3', 'ready'),
  ('book-v2-p228-143', 'book-v2-p228-143', 'Mathbook v2.0', 228, 143, 'Quadratics', 'Advanced Math', 3, 2025, 'March 2025', 'D', 'An object is launched from a height of 121
feet above the ground.
A quadratic func-
tion f models the height above the ground,
in feet, of the object t seconds after it is
launched.
According to the model, 2 sec-
onds after the object is launched, it reaches
a maximum height of 185 feet above the
ground. Which equation defines f?
A) f(t) = −16(t + 185)2 −2
B) f(t) = −16(t −185)2 + 2
C) f(t) = −16(t + 2)2 −185
D) f(t) = −16(t −2)2 + 185', '/mathbook-items/book-v2-p228-143.webp', '3885b4d35816695357c9828354edb2258cb8b0d7f1418d2937f58530b1fedc4a', 'ready'),
  ('book-v2-p228-144', 'book-v2-p228-144', 'Mathbook v2.0', 228, 144, 'Quadratics', 'Advanced Math', 3, 2025, 'March US 2025', 'A', 'x(13x + 27) + c = 5
In the given equation, c is a constant.
A
solution to the equation is −27 +
√
261
26
.
What is the value of c?
A) 14
B) 9
C) 5
D) 4', '/mathbook-items/book-v2-p228-144.webp', 'd3c44f78b9f0f07cab9e44a58d0bffa809ae0b3744ba5deb59140d809ad3f7b1', 'ready'),
  ('book-v2-p228-145', 'book-v2-p228-145', 'Mathbook v2.0', 228, 145, 'Quadratics', 'Advanced Math', 3, 2025, 'March US 2025', '179', 'The function h is defined by h(x)
=
−
√
x2 + bx + c, where b and c are constants.
In the xy-plane, the graph of y = h(x) con-
tains the points (2, 0) and

0, −
√
358

. If
h(m) = 0, what is the greatest possible value
of m?', '/mathbook-items/book-v2-p228-145.webp', '058b0ee24a6f804797eaab815baf523d70bdf5ef4be75adf9501d782ecd6ea4e', 'ready'),
  ('book-v2-p228-146', 'book-v2-p228-146', 'Mathbook v2.0', 228, 146, 'Quadratics', 'Advanced Math', 3, 2025, 'March 2025', 'C', 'The function f is a quadratic function. In
the xy-plane, the graph of y = f(x) has
a vertex at (1, 7) and passes through the
points (2, 53) and (−1, 191).
What is the
value of f(−2) −f(0)?
A) 145
B) 237
C) 368
D) 421', '/mathbook-items/book-v2-p228-146.webp', 'b005cd629e8e81470b7b5dc94985b6c3acebe8734a3dc3e1db4ae23d25e6b44a', 'ready'),
  ('book-v2-p228-147', 'book-v2-p228-147', 'Mathbook v2.0', 228, 147, 'Quadratics', 'Advanced Math', 3, 2025, 'March 2025', 'D', 'y = −0.5
y = x2 + 8x + a
In the given system of equations, a is a pos-
itive integer constant. The system has no
real solutions.
What is the least possible
value of a?
A) 13
B) 14
C) 15
D) 16', '/mathbook-items/book-v2-p228-147.webp', 'fcdce8af5440d89efd32bef89b6915f6f4d7ec9c87914a294a79a3227021b2a8', 'ready'),
  ('book-v2-p228-148', 'book-v2-p228-148', 'Mathbook v2.0', 228, 148, 'Quadratics', 'Advanced Math', 3, 2025, 'March 2025', 'D', 'y = x −c
y = −6(x −12)2
In the given system of equations, c is a con-
stant. The system has two distinct real so-
lutions. Which of the following could be the
value of c?
A) 7
B) 11
C)
287
24
D) 17', '/mathbook-items/book-v2-p228-148.webp', '73653d0d49a12dc3a05e3423b9a4379e8f8d658e26d0ec78c4403cb00995e728', 'ready'),
  ('book-v2-p229-149', 'book-v2-p229-149', 'Mathbook v2.0', 229, 149, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', 'B', 'f(x) = x2 −4x −320
The function f is defined by the given equa-
tion.
Which of the following equivalent
forms of the equation displays the minimum
value of the function as a constant or coeffi-
cient?
A) f(x) = x2 −4(x + 80)
B) f(x) = (x −2)2 + (−324)
C) f(x) = x(x −4) + (−320)
D) f(x) = (x + 16)(x −20)', '/mathbook-items/book-v2-p229-149.webp', '11a5b6a6db3c1aa0a8944a2f9f7d181282fd6d5b2571b0121bc7487652217ef0', 'ready'),
  ('book-v2-p229-150', 'book-v2-p229-150', 'Mathbook v2.0', 229, 150, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', 'B', '3x2 −5x −5 = 0
What is the greatest solution to the given
equation?
A) 5
6 −
√
85
6
B) 5
6 +
√
85
6
C) 5
3 −
√
85
3
D) 5
3 +
√
85
3', '/mathbook-items/book-v2-p229-150.webp', '3a942867549bea96530990fa3a76ee12578391897c89f397c23542bc7431e3f5', 'ready'),
  ('book-v2-p229-151', 'book-v2-p229-151', 'Mathbook v2.0', 229, 151, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', 'A', 'y = x2 + 17x + 4
y = x + 4
The graphs of the equations in the given sys-
tem intersect at the point (x, y) in the xy-
plane. What is a possible value of x?
A) −16
B) −15
C) 13
D) 15', '/mathbook-items/book-v2-p229-151.webp', '6b2118f78f9338d2888a9594403a530e0d7420cbb6a8db397fa65c03825d9918', 'ready'),
  ('book-v2-p229-152', 'book-v2-p229-152', 'Mathbook v2.0', 229, 152, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', 'D', 'Which quadratic equation has exactly one
distinct real solution?
A) x2 −16 = 0
B) x2 + 16 = 0
C) x2 −16x + 56 = 0
D) x2 −16x + 64 = 0', '/mathbook-items/book-v2-p229-152.webp', '44996b1a896511439eaede316c23b1ae9dc951c6a93cea672173ea78cd5578f1', 'ready'),
  ('book-v2-p229-153', 'book-v2-p229-153', 'Mathbook v2.0', 229, 153, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', '0.059', 'f(x) = −0.0038400x2 + 15.236x −15, 103
The model shown gives the predicted av-
erage Arctic sea ice area f(x), in millions
of square kilometers, for September of each
year x, where x represents a year and 1979 ≤
x ≤2012. Based on the model, what is the
positive difference, in millions of square kilo-
meters, between the predicted average Arc-
tic sea ice area for September of the year
1991 and the predicted average Arctic sea
ice area for September of the year 1992?
(Round your answer to the nearest thou-
sandth.)', '/mathbook-items/book-v2-p229-153.webp', '1886f7205c29b249f656851ea8e5cf770fdd15af9b9e0d359b3751ab0be6f6db', 'ready'),
  ('book-v2-p230-154', 'book-v2-p230-154', 'Mathbook v2.0', 230, 154, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', '-24', '1
cx = x
96 + 1
c
In the given equation, c is a constant. If the
equation has exactly one solution, what is
the value of c?', '/mathbook-items/book-v2-p230-154.webp', 'a4dd2b403ba6fa86b3b9fcb3484a33d42e989a1d7f8ac9509f9c7c8bbb125450', 'ready'),
  ('book-v2-p230-155', 'book-v2-p230-155', 'Mathbook v2.0', 230, 155, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', 'C', 'y = 0
y = 8(x2 −36)
Which ordered pair (x, y) is a solution to the
given system of equations?
A) (0, 6)
B) (0, 36)
C) (6, 0)
D) (36, 0)', '/mathbook-items/book-v2-p230-155.webp', '2d9f7917a8052f3e49134a6cc6a3ac1c489f1ffa1371a57191ae65d41cb21daf', 'ready'),
  ('book-v2-p230-156', 'book-v2-p230-156', 'Mathbook v2.0', 230, 156, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', 'C', '(x −42)2 = 1
What is the sum of the solutions to the given
equation?
A) 42
B) 43
C) 84
D) 85', '/mathbook-items/book-v2-p230-156.webp', 'bde7d8ead0f02a14bedf3432fb2ac242f5d97274cc58b22d13f0912ee2e45a5b', 'ready'),
  ('book-v2-p230-157', 'book-v2-p230-157', 'Mathbook v2.0', 230, 157, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', '1.6', 'h(t) = −16t2 + b
The function h estimates an object’s height,
in feet, above the ground t seconds after the
object is dropped, where b is a constant. The
function estimates that the object is 40.96
feet above the ground when it is dropped
at t = 0. How many seconds after being
dropped does the function estimate the ob-
ject will hit the ground?', '/mathbook-items/book-v2-p230-157.webp', 'c5ab9bc55cbb5759740f90b2d89355227db266c13c5b08bccbf1b97d7d04b420', 'ready'),
  ('book-v2-p230-158', 'book-v2-p230-158', 'Mathbook v2.0', 230, 158, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', 'B', 'x2 −28x = 0
Which of the following is a solution to the
given equation?
A) 56
B) 28
C) 14
D)
√
28', '/mathbook-items/book-v2-p230-158.webp', 'e33a9b2517df54ef56c157bc8b8a1f0eee34dd64e5c497988e2270d631271105', 'ready'),
  ('book-v2-p230-159', 'book-v2-p230-159', 'Mathbook v2.0', 230, 159, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', 'A', 'x2 −15x + 12 = 0
What is the sum of the solutions to the given
equation?
A) 15
B) 12
C) 3
D) 0', '/mathbook-items/book-v2-p230-159.webp', '53e125e1c2b2252293bacff97f4bbf9a7f7729b89e7a8e5b7ca9233c25cc555e', 'ready'),
  ('book-v2-p231-160', 'book-v2-p231-160', 'Mathbook v2.0', 231, 160, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', 'A', 'The function f(x) = 1
7(x −6)2 + 4 gives
a toy car’s height above the ground f(x), in
inches, x seconds after it started moving on
an elevated track, where 0 ≤x ≤10. Which
of the following is the best interpretation
of the vertex of the graph y = f(x) in the
xy-plane?
A) The toy car’s minimum height was 4
inches above the ground.
B) The toy car’s minimum height was 6
inches above the ground.
C) The toy car’s height was 4 inches above
the ground when it started moving.
D) The toy car’s toy car’s height was
6 inches above the ground when it
started moving', '/mathbook-items/book-v2-p231-160.webp', 'b1c4438b95efa0d4159ae2e0c29d0abb06d5c239abd3c40e734eb7ed1ecce7d6', 'ready'),
  ('book-v2-p231-161', 'book-v2-p231-161', 'Mathbook v2.0', 231, 161, 'Quadratics', 'Advanced Math', 5, 2025, 'May 2025', '167', 'The function h is defined by
h(x) = −
√
x2 + bx + c,
where b and c are constants. In the xy-plane,
the graph of y = h(x) contains the points
(2, 0) and (0, −
√
334). If h(m) = 0, what is
the greatest possible value of m?', '/mathbook-items/book-v2-p231-161.webp', '6923acbd62dcf09df32136ded9884242281057d36d883343c64287f567807f0e', 'ready'),
  ('book-v2-p231-162', 'book-v2-p231-162', 'Mathbook v2.0', 231, 162, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', '-15', '−x2 + bx −64 = 0
In the given equation, b is an integer. The
equation has no real solutions. What is the
least possible value of b?', '/mathbook-items/book-v2-p231-162.webp', 'e3eac6bb50ed0a40dd3c3e7af06f62bd4c5d79f412277e856a6cc67243338ad6', 'ready'),
  ('book-v2-p231-163', 'book-v2-p231-163', 'Mathbook v2.0', 231, 163, 'Quadratics', 'Advanced Math', 6, 2025, 'June 2025', 'D', 'x2 −2 = 23
Which value is a solution to the given equa-
tion?
A) −23
B) −21
C) −2
D) 5', '/mathbook-items/book-v2-p231-163.webp', 'f621f47123bebf241798edf7dbf8f47432656fb7018a24e2c13e175943954204', 'ready'),
  ('book-v2-p231-164', 'book-v2-p231-164', 'Mathbook v2.0', 231, 164, 'Quadratics', 'Advanced Math', 6, 2025, 'June 2025', 'B', 'm(t) = −0.0274
 t
7
2
+7.3873
 t
7

+75.032
The function m gives the predicted body
mass m(t), in kilograms (kg), of a male gi-
raffe t days after it was born in a wildlife re-
serve, where t ≤390. Which of the following
is the best interpretation of the statement
“m(140) is approximately equal to 212” in
this context?
A) The predicted body mass of a male
giraffe was approximately 140 kg 212
days after it was born.
B) The predicted body mass of a male
giraffe was approximately 212 kg 140
days after it was born.
C) The predicted body mass of a male gi-
raffe was approximately 212 kg 140
7 days
after it was born.
D) The predicted body mass of a male gi-
raffe was approximately 140
7 kg 212 days
after it was born.', '/mathbook-items/book-v2-p231-164.webp', 'fb6bbe031f8a78dbabc37fbd5d1321bfbe6b8779944089facde1dc513e65b12a', 'ready'),
  ('book-v2-p232-165', 'book-v2-p232-165', 'Mathbook v2.0', 232, 165, 'Quadratics', 'Advanced Math', 6, 2025, 'June 2025', '1', '(2x2 + 3x −3) −(7x2 + 2x)
The given expression is equivalent to
−5x2 + ax −3,
where a is a constant. What is the value of
a?', '/mathbook-items/book-v2-p232-165.webp', 'd705d92ba0369a4286151b0c6862cabc1e042e3189be46942440b029daeff48d', 'ready'),
  ('book-v2-p232-166', 'book-v2-p232-166', 'Mathbook v2.0', 232, 166, 'Quadratics', 'Advanced Math', 6, 2025, 'June 2025', 'D', 'y = −3x2 −40
y = qx −37
In the given system of equations, q is a pos-
itive constant. The graphs of the equations
in the given system intersect at exactly one
point, (x, y), in the xy-plane. What is the
value of x?
A) −77
B) −43
C) −6
D) −1', '/mathbook-items/book-v2-p232-166.webp', '46be8c25d224ea05f428d22856628f4e8e5ee32a530f02fd553014dcf562be7f', 'ready'),
  ('book-v2-p232-167', 'book-v2-p232-167', 'Mathbook v2.0', 232, 167, 'Quadratics', 'Advanced Math', 6, 2025, 'June 2025', 'D', 'x2 −11x −3 = 0
What is a solution to the given equation?
A)
11+√
(−11)2−4(1)(−3)
2(−3)
B)
11+√
(−11)2−4(1)(−3)
2(1)
C)
3+√
(−3)2−4(1)(−11)
2(−3)
D)
3+√
(−3)2−4(1)(−11)', '/mathbook-items/book-v2-p232-167.webp', '27dd04991288b6a6eaf41285342af7f2a83bfd119ce9d0efd15262d9b020f199', 'ready'),
  ('book-v2-p232-168', 'book-v2-p232-168', 'Mathbook v2.0', 232, 168, 'Quadratics', 'Advanced Math', 6, 2025, 'June 2025', 'D', 'f(x) = (x −a)(x −b)
The function f is defined by the given
equation, where a and b are integer con-
stants. If f(32) > 0, f(35) < 0, and f(38) >
0, which of the following could be the value of a+
b?
A) 35
B) 37
C) 67
D) 69', '/mathbook-items/book-v2-p232-168.webp', '38cd29a994809006dd4247f453986c5f0932e8000e399d5c08aaf28ab977f68c', 'ready'),
  ('book-v2-p232-169', 'book-v2-p232-169', 'Mathbook v2.0', 232, 169, 'Quadratics', 'Advanced Math', 6, 2025, 'June 2025', '167', '√
k −x = 42 −x
In the given equation, k is a constant.
The equation has exactly one real solution.
What is the minimum possible value of 4k?', '/mathbook-items/book-v2-p232-169.webp', '4ca27c38e0deb5afb708bf932e77e18999134edc0b17f5e5cfc545026de678e9', 'ready'),
  ('book-v2-p232-170', 'book-v2-p232-170', 'Mathbook v2.0', 232, 170, 'Quadratics', 'Advanced Math', 6, 2025, 'June 2025', '3135', 'z(kz −112) = 0
In the given equation, k is an integer con-
stant. If the equation has two distinct real
solutions, what is the greatest possible value
of k?', '/mathbook-items/book-v2-p232-170.webp', '59de02618395f8fa9edbf886a3b4c8f7b3efedba8493b532839990e25a796ee6', 'ready'),
  ('book-v2-p233-171', 'book-v2-p233-171', 'Mathbook v2.0', 233, 171, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', 'A', 'x2 + y = 21
−x + y = 1
The solutions to the given system of equa-
tions are of the form (x, y). What is a pos-
sible value of x?
A) −5
B) −4
C) −1
D) 21', '/mathbook-items/book-v2-p233-171.webp', 'da208c72898baecef47508d15472c9cdb08776de77eb5e15239f89d99fbd37cd', 'ready'),
  ('book-v2-p233-172', 'book-v2-p233-172', 'Mathbook v2.0', 233, 172, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', 'C', '20
40
60
80
100
400
800
1,200
1,600
2,000
x
y
The graph gives the estimated revenue, in
dollars, for a company when the price of the
company’s product is x dollars. What does
the y-value of the vertex of the graph repre-
sent in this context?
A) The price, in dollars, of the company’s
product
B) The minimum estimated revenue, in
dollars
C) The maximum estimated revenue, in
dollars
D) The estimated revenue,
in dollars,
when the price of the company’s prod-
uct is 0 dollars', '/mathbook-items/book-v2-p233-172.webp', '06cd2b6b21e5900d29cf384d450fd35a1dfd722303692d695165329a96445a0d', 'ready'),
  ('book-v2-p233-173', 'book-v2-p233-173', 'Mathbook v2.0', 233, 173, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', 'D', 'w2 + 8w −28 = 0
Which of the following is a solution to the
given equation?
A) 4 −2
√
11
B) 2
√
11
C)
√
11
D) −4 + 2
√
11', '/mathbook-items/book-v2-p233-173.webp', 'cda98c92f5e9a6cf16d4dc106c25f88815ac065a507fd7f2b2849e6639cedeb3', 'ready'),
  ('book-v2-p233-174', 'book-v2-p233-174', 'Mathbook v2.0', 233, 174, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', 'A', 'The function f(x) =
1
9(x −6)2 + 3 gives
a toy car’s height above the ground f(x), in
inches, x seconds after it started moving on
an elevated track, where 0 ≤x ≤10. Which
of the following is the best interpretation of
the vertex of the graph of y = f(x) in the
xy-plane?
A) The toy car’s minimum height was 3
inches above the ground.
B) The toy car’s minimum height was 6
inches above the ground.
C) The toy car’s height was 3 inches above
the ground when it started moving.
D) The toy car’s height was 6 inches above
the ground when it started moving.', '/mathbook-items/book-v2-p233-174.webp', '3f8345f293372033977d71ec767a20874795fc2ec8a82755a65aca4c68efe24d', 'ready'),
  ('book-v2-p234-175', null, 'Mathbook v2.0', 234, 175, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', '5', 'Function f is a quadratic function.
The
graph of y = f(x) in the xy-plane has a
vertex at (4, −6), contains the point (3, 8),
and has a y-intercept at (0, a). The graph
of y = 5 + f(x) has a y-intercept at (0, b).
What is the positive difference between a
and b?', '/mathbook-items/book-v2-p234-175.webp', 'af09459a210a76599bf0abc90d077ff873c173d80ffecf64c6d36435c4e58728', 'needs_review'),
  ('book-v2-p234-176', null, 'Mathbook v2.0', 234, 176, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', 'B', 'At what value of x does the graph of
y = x2 + 18x −23
reach its minimum in the xy-plane?
A) −23
B) −9
C) 9
D) 18', '/mathbook-items/book-v2-p234-176.webp', 'a70c1070a3c4975cc56c63d03ce1f64719fb58bb489336309c02b0b788e92a12', 'needs_review'),
  ('book-v2-p234-177', null, 'Mathbook v2.0', 234, 177, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', 'B', 'x + 5 = 11
y = 3x2 + 3
At what point (x, y) do the graphs of the
equations in the given system intersect?
A) (6, 108)
B) (6, 111)
C) (11, 3)
D) (11, 366)', '/mathbook-items/book-v2-p234-177.webp', '3bc55ef703655c0c897db78e1e38ba55f19a1401696018cf8bec245bad2ad6d2', 'needs_review'),
  ('book-v2-p234-178', null, 'Mathbook v2.0', 234, 178, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', '8', '18x2 −24x + c = 0
In the given equation, c is a constant. The
equation has exactly one solution. What is
the value of c?', '/mathbook-items/book-v2-p234-178.webp', '63f586a29be8a81ac570a922674cb8139e8e360c914a8ddbe66f4bb3a8440166', 'needs_review'),
  ('book-v2-p234-179', null, 'Mathbook v2.0', 234, 179, 'Quadratics', 'Advanced Math', 6, 2025, 'June US 2025', '45', 'x + 1
5x2
= k
x
In the given equation, k is a constant. The
solution to the given equation is
1
224. What
is the value of k?', '/mathbook-items/book-v2-p234-179.webp', '89ea70cbba0988b9fc076ace81a21b86b85fabc8e6e37c954fbe2ed2cb7df293', 'needs_review')
on conflict (source_id) do nothing;

commit;

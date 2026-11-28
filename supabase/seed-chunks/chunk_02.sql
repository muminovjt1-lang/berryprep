begin;
set local standard_conforming_strings = on;

insert into berry_private.mathbook_source_items (source_id, canonical_question_id, edition, source_page, source_item, subtopic, domain, exam_month, exam_year, source_exam_label, answer_key, extracted_text, crop_path, fingerprint, status)
values
  ('book-v2-p9-1', 'book-v2-p9-1', 'Mathbook v2.0', 9, 1, 'Expressions', 'Advanced Math', 3, 2023, 'March US 2023', 'D', 'The ratio of a person’s weight on Earth to
the person’s weight on the Moon is constant.
An astronaut who weighs 540 newtons on
Earth weighs 90 newtons on the Moon. An-
other astronaut weighs w newtons on Earth.
Which of the following expressions repre-
sents this astronaut’s weight, in newtons,
on the Moon?
A) 6w
B) 0.6w
C) 6
w
D) w
6', '/mathbook-items/book-v2-p9-1.webp', '901e5256ac4a3f2f00571a5ff1b635910496f1b18782562b13941f89d8180bea', 'ready'),
  ('book-v2-p9-2', 'book-v2-p9-2', 'Mathbook v2.0', 9, 2, 'Expressions', 'Advanced Math', 3, 2023, 'March US 2023', 'D', 'Which of the following expressions is equiv-
alent to (a
4 + b
3)2?
A) a2
4 + b2
3
B) a2
16 + b2
9
C) a2
4 + ab
12 + b2
3
D) a2
16 + ab
6 + b2
9', '/mathbook-items/book-v2-p9-2.webp', '9e94489d63f8a8b2d9953fcb9d14ea3f9ed9d44ab5040d0211d4670366144454', 'ready'),
  ('book-v2-p9-3', 'book-v2-p9-3', 'Mathbook v2.0', 9, 3, 'Expressions', 'Advanced Math', 3, 2023, 'March US 2023', 'A', 'Jaqueline spent $150 for supplies and gas
to start a lawn-mowing service. She charges
$25 for each lawn she mows.
In the first
week Jaqueline made $50 after the cost of
supplies and gas was deducted. Which equa-
tion represents this situation, where x is the
number of lawns Jaqueline mowed during
the first week?
A) 25x −150 = 50
B) 50 −25x = 150
C) 150 −25x = 50
D) 25x + 50 = 150', '/mathbook-items/book-v2-p9-3.webp', 'c7ae059ffb28d7a669d7ff7786433fe894c4ee144be24a0f37874c823569e333', 'ready'),
  ('book-v2-p9-4', 'book-v2-p9-4', 'Mathbook v2.0', 9, 4, 'Expressions', 'Advanced Math', 6, 2023, 'June 2023', 'C', 'Which expression is equivalent to
(3x3 −x2 + 4)(5x2 + 8x)?
A) 15x5 + 19x4 −8x3 + 20x + 32
B) 15x5 + 19x4 −8x3 −20x2 + 32
C) 15x5 + 19x4 −8x3 + 20x2 + 32x
D) 15x5 + 29x4 −8x3 −20x2 + 32x', '/mathbook-items/book-v2-p9-4.webp', '1035a9c78b75c08e2eb22289af611212ebef14d5a25a8dcb38f08de52a4b5c3f', 'ready'),
  ('book-v2-p10-5', 'book-v2-p10-5', 'Mathbook v2.0', 10, 5, 'Expressions', 'Advanced Math', 6, 2023, 'June 2023', '343', 'If 6
7p + 12 = 54 what is the value of 7p?', '/mathbook-items/book-v2-p10-5.webp', '283f3af6e56e1bc131b69fc3b288451820a41622f8e08cd13a2f0b5e201f24da', 'ready'),
  ('book-v2-p10-6', 'book-v2-p10-6', 'Mathbook v2.0', 10, 6, 'Expressions', 'Advanced Math', 6, 2023, 'June 2023', 'D', 'b2 + 5c = 9d
The given equation relates the real numbers
b, c, and d, where d > 5
9c. Which equation
correctly expresses b in terms of c and d?
A) b = 9d + 5c
2
B) b = 9d −5c
2
C) b = ±
√
9d + 5c
D) b = ±
√
9d −5c', '/mathbook-items/book-v2-p10-6.webp', 'dcfc01b6d65148e76d7d012e544e3f08739f08fd8c9e96a6f6c20bb6d5ce64fe', 'ready'),
  ('book-v2-p10-7', 'book-v2-p10-7', 'Mathbook v2.0', 10, 7, 'Expressions', 'Advanced Math', 8, 2023, 'August US 2023', '72', 'If x3 + y3 = 12 and x3 −y3 = 6, what
is the value of x6 −y6?', '/mathbook-items/book-v2-p10-7.webp', '4e0f8c7853936c847d7f6dcf2094f0b0650b2098985f7f9a6191041827bedb89', 'ready'),
  ('book-v2-p10-8', 'book-v2-p10-8', 'Mathbook v2.0', 10, 8, 'Expressions', 'Advanced Math', 8, 2023, 'August US 2023', 'A', 'Which expression is equivalent to
2(xy2 + x2y) −8(xy2 −4x2y)?
A) −6xy2 + 34x2y
B) −6xy2 + 33x2y
C) −6xy2 −30x2y
D) −6xy2 −31x2y', '/mathbook-items/book-v2-p10-8.webp', '59c3bfdafaf2ccc00ef5c44bd204c1ba21cef3501afdd102f63a92294349292f', 'ready'),
  ('book-v2-p10-9', 'book-v2-p10-9', 'Mathbook v2.0', 10, 9, 'Expressions', 'Advanced Math', 11, 2023, 'November 2023', '8', 'If 2x + 3 = 9, what is the value of 4x −4?', '/mathbook-items/book-v2-p10-9.webp', '377ed4d45cea65c7b01de8e3fc54926aa3d8a27f6399f62d449f3e8dd7e03707', 'ready'),
  ('book-v2-p10-10', 'book-v2-p10-10', 'Mathbook v2.0', 10, 10, 'Expressions', 'Advanced Math', 11, 2023, 'November 2023', 'C', 'Which expression is equivalent to (131y)
1
2,
where y > 1?
A) 131√y
B)
√
131y
C) √131y
D)
p
(131y)2', '/mathbook-items/book-v2-p10-10.webp', 'af056841e6b68ea8f2ed3023c90e62f8581bff2aad49d4c87b42d54af3a979ea', 'ready'),
  ('book-v2-p11-11', 'book-v2-p11-11', 'Mathbook v2.0', 11, 11, 'Expressions', 'Advanced Math', 11, 2023, 'November 2023', 'A', 'Which expression is equivalent to
(5a2 −3ab + 7b2) −(4a2 + ab −2b2)
A) a2 −4ab + 9b2
B) a2 −2ab + 5b2
C) a4 −4a2b2 + 9b4
D) a4 −2a2b2 + 5b4', '/mathbook-items/book-v2-p11-11.webp', '0d1ca1da3934acaca2c1f8b1e3ab8c08c8cfefa16ce6326744737d137f1c67d5', 'ready'),
  ('book-v2-p11-12', 'book-v2-p11-12', 'Mathbook v2.0', 11, 12, 'Expressions', 'Advanced Math', 11, 2023, 'November 2023', 'B', '7x + 16 = 4
y
The given equation relates the distinct pos-
itive numbers x and y. Which equation cor-
rectly expresses y in terms of x?
A) y = 7x + 12
B) y =
4
7x + 16
C) y = 7x + 16
4
D) y = 4(7x + 16)', '/mathbook-items/book-v2-p11-12.webp', '69298db421fc3d08539266874465f4f6d7f8d3d14ceb5a59b556aaa539722047', 'ready'),
  ('book-v2-p11-13', 'book-v2-p11-13', 'Mathbook v2.0', 11, 13, 'Expressions', 'Advanced Math', 11, 2023, 'November 2023', 'B', 'A total of 6 squares each have side length
r.
A total of 3 equilateral triangle each
have side length t.
None of these squares
and triangles shares a side. The sum of the
perimeters of all these squares and trian-
gles is 75. Which equation represents this
situation?
A) 18r + 12t = 75
B) 24r + 9t = 75
C) 3r + 6t = 75
D) 6r + 3t = 75', '/mathbook-items/book-v2-p11-13.webp', 'aa140b87125003278f2682a384c797efe764630760bc24ac21d2420c67a7a3d8', 'ready'),
  ('book-v2-p11-14', 'book-v2-p11-14', 'Mathbook v2.0', 11, 14, 'Expressions', 'Advanced Math', 12, 2023, 'December 2023', 'A', 'v = −w
130x
The given equation relates the distinct pos-
itive numbers v, w, and x. Which equation
correctly expresses w in terms of v and x?
A) w = −130vx
B) w = −130v
x
C) w = −
x
130v
D) w = v + 130x', '/mathbook-items/book-v2-p11-14.webp', '2792cb76f91a2b686ba79dc394c669710111a6a466797054a4b4dfc0e87c2aee', 'ready'),
  ('book-v2-p12-15', 'book-v2-p12-15', 'Mathbook v2.0', 12, 15, 'Expressions', 'Advanced Math', 12, 2023, 'December 2023', 'B', 'Which expression is equivalent to
15(x + 10)?
A) 15x + 10
B) 15x + 150
C) 15x + 25
D) 15x + 5', '/mathbook-items/book-v2-p12-15.webp', '8f4b033f80d9abfa18b9b896510c4b6fa22fe60b517163c088f97aa00aa40413', 'ready'),
  ('book-v2-p12-16', 'book-v2-p12-16', 'Mathbook v2.0', 12, 16, 'Expressions', 'Advanced Math', 12, 2023, 'December 2023', 'D', 'Which expression is equivalent to
60y + 90y?
A) 540y2
B) 540y
C) 150y2
D) 150y', '/mathbook-items/book-v2-p12-16.webp', '4174ed4c113bd0f28e19bc2536a56953d24f83bcf12b13e262a0d5afd3084bd6', 'ready'),
  ('book-v2-p12-17', 'book-v2-p12-17', 'Mathbook v2.0', 12, 17, 'Expressions', 'Advanced Math', 12, 2023, 'December 2023', 'B', 'If 9(x + 3) = 81, what is the value of x + 3?
A) 6
B) 9
C) 69
D) 72', '/mathbook-items/book-v2-p12-17.webp', '4add93b00759715dec04db1f17512eb846c6e8b04ec4b59d6fdab025074fe500', 'ready'),
  ('book-v2-p12-18', 'book-v2-p12-18', 'Mathbook v2.0', 12, 18, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', 'D', 'Which expression is equivalent to
(9nr2 + 3nr) + (6n2r + 5nr)?
A) 15n2r2 + 8nr
B) 15n3r3 + 8n2r2
C) 54n3r3 + 15n2r2
D) 9nr2 + 6n2r + 8nr', '/mathbook-items/book-v2-p12-18.webp', '5226f292c523f5f63a18728b417a0e605a593986a9c6501e3c0c4b772b02306f', 'ready'),
  ('book-v2-p12-19', 'book-v2-p12-19', 'Mathbook v2.0', 12, 19, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', 'A', 'v = −w
161x
The given equation relates the distinct pos-
itive numbers v, w, and x. Which equation
correctly expresses w in terms of v and x?
A) w = −161vx
B) w = −161v
x
C) w = −
x
161v
D) w = v + 161x', '/mathbook-items/book-v2-p12-19.webp', '79b5e1ad3c79da13212b51576ee5ec6873e3535494f05d36cbfced4f535c3475', 'ready'),
  ('book-v2-p13-20', 'book-v2-p13-20', 'Mathbook v2.0', 13, 20, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', 'B', 'Which expression is equivalent to 16(x+5)?
A) 16x + 5
B) 16x + 80
C) 16x + 21
D) 16x + 11', '/mathbook-items/book-v2-p13-20.webp', 'ec66673f75f4620f5c0ae6349c40a0d9f51f6c6cb1f8e3b10d63ac8f3c185091', 'ready'),
  ('book-v2-p13-21', 'book-v2-p13-21', 'Mathbook v2.0', 13, 21, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', 'C', 'Which expression is equivalent to
y + 2
x −9 + y(x −9)
x2y −9xy?
A)
xy + y −7
x3y −18x2y + 81xy
B)
xy + 10y + 2
x2y −9xy + x −9
C) xy2 + 3xy −9y
x2y −9xy
D)
xy2 + 3xy −9y
x3y −18x2y + 81xy', '/mathbook-items/book-v2-p13-21.webp', 'cae3b27ffec814659b39486c2756cecda9b696c684ed1b2fe56367fec0c817d3', 'ready'),
  ('book-v2-p13-22', 'book-v2-p13-22', 'Mathbook v2.0', 13, 22, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', 'B', 'x = 2a(b + 5)
The given equation relates the positive num-
bers a, b, and x. Which equation correctly
expresses a in terms of b and x?
A) a = x
2 −(b + 5)
B) a =
x
2(b + 5)
C) a = 2(b + 5)
x
D) a = 2x(b + 5)', '/mathbook-items/book-v2-p13-22.webp', '95bef5003fc050bd830c9db8645bbbe5855b77db2cc07261fc84c9e246d909f6', 'ready'),
  ('book-v2-p13-23', 'book-v2-p13-23', 'Mathbook v2.0', 13, 23, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', 'B', 'x = 2a(b + 3)
The given equation relates positive numbers
x,a, and b.
Which equation correctly ex-
presses a in terms of b and x?
A) a =x
2−4b + 3
B) a =
x
2(b + 3)
C) a = 2(b + 3)
x
D) a = 2x(b + 3)', '/mathbook-items/book-v2-p13-23.webp', '0f6186388877f832dab113c68332bc7314ac17575f6ed91ecb886e7407c08c36', 'ready'),
  ('book-v2-p13-24', 'book-v2-p13-24', 'Mathbook v2.0', 13, 24, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', '3', 'If x
y = 63 and cx
3y = 63, what is the value of
c?', '/mathbook-items/book-v2-p13-24.webp', '857f4e1ed5cf8ab9a5760c697d4c2109cabd16301397400c6ea15b200231e9d9', 'ready'),
  ('book-v2-p14-25', 'book-v2-p14-25', 'Mathbook v2.0', 14, 25, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', 'C', 'The function f gives the product of a num-
ber, x, and a number that is 66 more than
x. Which equation defines f?
A) f(x) = x2 + x + 66
B) f(x) = x2 + 66
C) f(x) = x2 + 66x
D) f(x) = x2 + 66x + 66', '/mathbook-items/book-v2-p14-25.webp', '497c8c53b1f201a31d69a5ddb6ebfe75c527c8af053d20953b152dc2240822f9', 'ready'),
  ('book-v2-p14-26', 'book-v2-p14-26', 'Mathbook v2.0', 14, 26, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', '96', 'If
8 + 9(6 −x)
4
= 7(6 −x)
3
,
what is the value of 6 −x?', '/mathbook-items/book-v2-p14-26.webp', '7b45a38659e7073ce63c1a5af9b5032b8b7f18e2377fe1e5a9f6adb151fa038f', 'curated'),
  ('book-v2-p14-27', 'book-v2-p14-27', 'Mathbook v2.0', 14, 27, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', '192', 'If
7
8p + 35 = 56,
what is the value of 8p?', '/mathbook-items/book-v2-p14-27.webp', '3661ab2e5669a8b76b86da37f2d34aef7904ff770628a227eefaa80a3f55fd22', 'ready'),
  ('book-v2-p14-28', 'book-v2-p14-28', 'Mathbook v2.0', 14, 28, 'Expressions', 'Advanced Math', 5, 2024, 'May 2024', '11', '(5x3 −2) −(−6x3 + 3)
The given expression is equivalent to bx3 −5
where b is a constant. What is the value of
b?', '/mathbook-items/book-v2-p14-28.webp', 'c007acb5077225e34cee65dde183b3dab773f200774bd3424837ff48704b18a1', 'curated'),
  ('book-v2-p14-29', 'book-v2-p14-29', 'Mathbook v2.0', 14, 29, 'Expressions', 'Advanced Math', 6, 2024, 'June 2024', 'B', 'Which expression is equivalent
(x3 + 6x2 −8x) + 8(x2 + 4)?
A) x3 + 4x2 −8x + 32
B) x3 + 14x2 −8x + 32
C) x3 + 8x2 −8x + 32
D) x3 + 6x2 −8x + 32', '/mathbook-items/book-v2-p14-29.webp', 'c4cdf93b2d55e02650107c93a7c9db5050e3a53b2f159d4d453cfdb9ed63cfcc', 'ready'),
  ('book-v2-p14-30', 'book-v2-p14-30', 'Mathbook v2.0', 14, 30, 'Expressions', 'Advanced Math', 5, 2024, 'May US 2024', 'D', 'Which expression is equivalent to
(4x2 + 6) −(3x2)?
A) 7
B) 7x2 + 6
C) x2 −6
D) x2 + 6', '/mathbook-items/book-v2-p14-30.webp', 'aa303e7c19a374cadd5ea9fd66f55f3d32be8ff9559f392441304c3e7cddb3bf', 'ready'),
  ('book-v2-p15-31', 'book-v2-p15-31', 'Mathbook v2.0', 15, 31, 'Expressions', 'Advanced Math', 3, 2024, 'March 2024', 'C', 'Which expression is equivalent to
y + 4
x −7 + y(x −7)
x2y −7xy?
A)
xy + y −3
x3y −14x2y + 49xy
B)
xy + 8y + 4
x2y −7x2y + x −7
C) xy2 + 5xy −7y
x2y −7xy
D)
xy2 + 5xy −7y
x3y −14x2y + 49xy', '/mathbook-items/book-v2-p15-31.webp', 'f0445e407f3d6670db0acaab2c05f1d77e7483b4545cd43d5a718c139a93d9b6', 'ready'),
  ('book-v2-p15-32', 'book-v2-p15-32', 'Mathbook v2.0', 15, 32, 'Expressions', 'Advanced Math', 6, 2024, 'June 2024', '25', 'A piece of string with a length of 35 inches
is cut into two parts. One part has a length
of x inches, and the other part has a length
of y inches. The value of x is 5 more than
2 times the value of y. What is the value of
x?', '/mathbook-items/book-v2-p15-32.webp', '67013b54a0bdc5eac42a7e06295d54bb46b71ff587a86c3ba3182fee960680d3', 'ready'),
  ('book-v2-p15-33', 'book-v2-p15-33', 'Mathbook v2.0', 15, 33, 'Expressions', 'Advanced Math', 6, 2024, 'June 2024', 'A', 'If x
y = 3 and 5x
ty = 135, what is the value of
t?
A)
1
9
B)
3
C)
5
3
D) 9', '/mathbook-items/book-v2-p15-33.webp', '7966a9cedd2fc5fd62de6917fcb2aa3d2fabbb56ad12df5a7e8031b77b4d66a3', 'ready'),
  ('book-v2-p15-34', 'book-v2-p15-34', 'Mathbook v2.0', 15, 34, 'Expressions', 'Advanced Math', 6, 2024, 'June 2024', 'A', 'Which expression is equivalent to
(x3 + 4x2 −3x) + 5(x2 + 8)?
A) x3 + 9x2 −3x + 40
B) x3 + 4x2 −3x + 40
C) x3 + 8x2 −3x + 40
D) x3 + 5x2 −3x + 40', '/mathbook-items/book-v2-p15-34.webp', '62f8d5282f7a3969f6e328d09c4acdf81b25bf694cfdc6100e575d8dd83442b1', 'ready'),
  ('book-v2-p15-35', 'book-v2-p15-35', 'Mathbook v2.0', 15, 35, 'Expressions', 'Advanced Math', 6, 2024, 'June 2024', 'B', '2
c −7
d = 5
The given equation relates the variables c
and d, where c and d are greater than
1. Which equation correctly expresses d in
terms of c?
A) d =
c
7(2 −5c)
B) d =
7c
2 −5c
C) d = 7(2 −5c)
c
D) d = 2 −5c
7c', '/mathbook-items/book-v2-p15-35.webp', '615c342d0337f7a34f254a2469b580aab5bdeb042c9a491181e1acf39b128d6b', 'ready'),
  ('book-v2-p16-36', 'book-v2-p16-36', 'Mathbook v2.0', 16, 36, 'Expressions', 'Advanced Math', 6, 2024, 'June 2024', 'D', 'ak = b
12(7 + m)
The given equation relates the positive vari-
ables a, b, k, and m. Which equation cor-
rectly expresses m in terms of a, b, and k?
A) m = 12(ak −7)
b
B) m = ak −7 −b
12
C) m = ak −7b
12
D) m = 12ak
b
−7', '/mathbook-items/book-v2-p16-36.webp', 'cfaa0bb26178a8693d3e480f11fdb5bc90c54ca963e00f46c99b820510a0d3a2', 'ready'),
  ('book-v2-p16-37', 'book-v2-p16-37', 'Mathbook v2.0', 16, 37, 'Expressions', 'Advanced Math', 8, 2024, 'August 2024', 'A', 'If
a = 3k + 4r and b = 9k −12r + 6,
which expression is equivalent to a −b?
A) −6k + 16r −6
B) −6k + 16r + 6
C) −6k −8r + 6
D) −6k −8r −6', '/mathbook-items/book-v2-p16-37.webp', '8be0579798fba384939efdc4be40f148d2142a5c9b83988c85a532d8ea6a65b4', 'ready'),
  ('book-v2-p16-38', 'book-v2-p16-38', 'Mathbook v2.0', 16, 38, 'Expressions', 'Advanced Math', 8, 2024, 'August 2024', '4', '(9y + 9) −(5y + 7)
The given expression is equivalent to by + c,
where b and c are constants. What is the
value of b?', '/mathbook-items/book-v2-p16-38.webp', '211bb2832078c9d08ec3101b62d08ebd759549e52138945da9da0e84ff4ad001', 'ready'),
  ('book-v2-p16-39', 'book-v2-p16-39', 'Mathbook v2.0', 16, 39, 'Expressions', 'Advanced Math', 8, 2024, 'August 2024', 'B', 'The product of a positive number x and
the number that is 5 more than x is 104.
What is the value of x?
A) 4
B) 8
C) 13
D) 26', '/mathbook-items/book-v2-p16-39.webp', '5d2434c9ce26a6876edd789bb4208943ec9990e5e2b03cf8f6746ff11203fe8c', 'ready'),
  ('book-v2-p16-40', 'book-v2-p16-40', 'Mathbook v2.0', 16, 40, 'Expressions', 'Advanced Math', 8, 2024, 'August 2024', 'B', 'Which expression is equivalent to
15(x + 10)?
A) 15x + 10
B) 15x + 150
C) 15x + 25
D) 15x + 5', '/mathbook-items/book-v2-p16-40.webp', '8f4b033f80d9abfa18b9b896510c4b6fa22fe60b517163c088f97aa00aa40413', 'ready'),
  ('book-v2-p17-41', 'book-v2-p17-41', 'Mathbook v2.0', 17, 41, 'Expressions', 'Advanced Math', 8, 2024, 'August 2024', 'C', '20
p = 20
q −20
r −20
s
The given equation relates the positive vari-
ables p, q, r, and s. Which of the following
is equivalent to q?
A) p + r + s
B) 20(p + r + s)
C)
prs
pr + rs + ps
D)
prs
20p + 20r + 20s', '/mathbook-items/book-v2-p17-41.webp', '96224a0c2fd0c7ab55e355ee0097a776fb67abd0c71c7b4996474baeddcea8b7', 'ready'),
  ('book-v2-p17-42', 'book-v2-p17-42', 'Mathbook v2.0', 17, 42, 'Expressions', 'Advanced Math', 8, 2024, 'August US 2024', 'B', 'Which expression is equivalent to
20π2
π2 −x2 −20π
x + π?
A)
20π
π −x
B)
20πx
π2 −x2
C) 20π2 −20π
π2 −x2
D)
20π −10
(π −x2)(x + 1)', '/mathbook-items/book-v2-p17-42.webp', '1879557eefff122fc8d8dc0c5a059c7b6be24f1107c8a248e20274f211b2257a', 'ready'),
  ('book-v2-p17-43', 'book-v2-p17-43', 'Mathbook v2.0', 17, 43, 'Expressions', 'Advanced Math', 8, 2024, 'August US 2024', 'D', 'On average, a certain tree grows 51 centime-
ters every m months. At this rate, which
expression represents the number of cen-
timeters, on average, the tree grows every k
years?
A) 17m
4k
B) 17k
4m
C) 612m
k
D) 612k
m', '/mathbook-items/book-v2-p17-43.webp', '868fc99772babad359bf6f9f27fd51842399de967ce61c6bcac6bc1e6ff00bbf', 'ready'),
  ('book-v2-p17-44', 'book-v2-p17-44', 'Mathbook v2.0', 17, 44, 'Expressions', 'Advanced Math', 8, 2024, 'August US 2024', 'B', 'Which expression is equivalent to
(6t4 −3t2 + 3t −6) −(2t4 −4t3 + 6t2 −6)?
A) 4t4 + 4t3 −9t2 −3t −12
B) 4t4 + 4t3 −9t2 + 3t
C) 4t4 + t3 −9t −12
D) 4t4 + t3 + 3t', '/mathbook-items/book-v2-p17-44.webp', '55a9f703a39cd6f1205f1171bb8c2cf4c67cb112db06048d97f4c7c4be495a60', 'ready'),
  ('book-v2-p17-45', 'book-v2-p17-45', 'Mathbook v2.0', 17, 45, 'Expressions', 'Advanced Math', 10, 2024, 'October 2024', 'A', 'Which expression is equivalent to 4(x2 +6)?
A) 4x2 + 24
B) 4x2 + 10
C) 4x2 + 6
D) 4x2 −2', '/mathbook-items/book-v2-p17-45.webp', '96c4aa15187a075fcc8fe36ada8f8910433eba5bd519a4fce50cb268c9ee3db9', 'ready'),
  ('book-v2-p18-46', 'book-v2-p18-46', 'Mathbook v2.0', 18, 46, 'Expressions', 'Advanced Math', 8, 2024, 'August US 2024', 'C', 'b −22 = x
y
The given equation relates positive numbers
b, x, and y. Which equation correctly ex-
presses x in terms of b and y?
A) x = by −22
y
B) x = by −22
C) x = by −22y
D) x = b −22
y', '/mathbook-items/book-v2-p18-46.webp', 'bf1d906e4d7245036fe494706d9f10a3fa45aa7b2285002a7fad81eb742d4eb4', 'ready'),
  ('book-v2-p18-47', 'book-v2-p18-47', 'Mathbook v2.0', 18, 47, 'Expressions', 'Advanced Math', 10, 2024, 'October 2024', '6', 'The expression 72y5 −48y4 is equivalent to
ry4(12y −8), where r is a constant. What
is the value of r?', '/mathbook-items/book-v2-p18-47.webp', '6e130465a8fcf27c453ef37e8dbe15dcb1830401a4ee210b5d7df153ad6416d1', 'ready'),
  ('book-v2-p18-48', 'book-v2-p18-48', 'Mathbook v2.0', 18, 48, 'Expressions', 'Advanced Math', 10, 2024, 'October US 2024', 'D', 'Which expression is equivalent to
11(x2 −100y2)?
A) 11(x −2y)(x −50y)
B) 11(x −2y)(x + 50y)
C) 11(x −10y)(x −10y)
D) 11(x −10y)(x + 10y)', '/mathbook-items/book-v2-p18-48.webp', 'dcae963eee433b4f81292ea8ddff70396d25e5d667ceba4ef6391356764d2d8d', 'ready'),
  ('book-v2-p18-49', 'book-v2-p18-49', 'Mathbook v2.0', 18, 49, 'Expressions', 'Advanced Math', 10, 2024, 'October US 2024', 'D', 'Which expression is equivalent to
(9c + 8) −(4c3 −6)?
A) 4c3 + 9c + 2
B) 4c3 + 9c + 14
C) −4c3 + 9c + 2
D) −4c3 + 9c + 14', '/mathbook-items/book-v2-p18-49.webp', '7131f0c389b7a152aea36879d17c0f97f49fbd7c115392e3788a1c27cf002749', 'ready'),
  ('book-v2-p18-50', 'book-v2-p18-50', 'Mathbook v2.0', 18, 50, 'Expressions', 'Advanced Math', 10, 2024, 'October US 2024', 'B', 'The kinetic energy K, in joules, of an object
is given by the formula K = 1
2mv2, where m
is the mass of the object, in kilograms, and
v is the velocity of the object, in meters per
second.
If the kinetic energy of a certain
object can be found by using the formula
K = 32v2, what is the mass of the object,
in kilograms?
A) 1,024
B) 64
C) 32
D) 16', '/mathbook-items/book-v2-p18-50.webp', '3953c6e3a6cb3c620f0942e12ed15b21aaad0087f3c58cb6c2db3b7b3d1ddccc', 'ready'),
  ('book-v2-p19-51', 'book-v2-p19-51', 'Mathbook v2.0', 19, 51, 'Expressions', 'Advanced Math', 10, 2024, 'October US 2024', 'B', 'Which expression is equivalent to
11x3 + 2x2 + 7x?
A) 20(x3 + x2 + x)
B) x(11x2 + 2x + 7)
C) 7x(11x3 + 2x2 + 1)
D) 20(x3 + x2 + x)', '/mathbook-items/book-v2-p19-51.webp', '01f88bfca670281807a4baab095bbea97625cce318e418f0e847bfb179010cfe', 'ready'),
  ('book-v2-p19-52', 'book-v2-p19-52', 'Mathbook v2.0', 19, 52, 'Expressions', 'Advanced Math', 10, 2024, 'October US 2024', 'C', '49
p = 49
q −49
r −49
s
The given equation relates the positive vari-
ables p, q, r and s. Which of the following
is equivalent to q?
A) p + r + s
B) (49p + r + s)
C)
prs
pr + ps + rs
D)
prs
49p + 49r + 49s', '/mathbook-items/book-v2-p19-52.webp', 'e2ccda8d17e1521b896158e3dba27b62ab4a3e30eaddba0cb6f800d15fcb9a1e', 'ready'),
  ('book-v2-p19-53', 'book-v2-p19-53', 'Mathbook v2.0', 19, 53, 'Expressions', 'Advanced Math', 10, 2024, 'October 2024', 'D', 'The total mass, in kilograms, of r identi-
cal objects is t. Which expression represents
the total mass, in kilograms, of 146r of these
objects?
A) 146 −t
B) 146 + t
C)
t
146
D) 146t', '/mathbook-items/book-v2-p19-53.webp', 'cb3318be66c12c9dc6450ca69379ab5a0b8b4fd1565dd8f6ef69af0070101f29', 'ready'),
  ('book-v2-p19-54', 'book-v2-p19-54', 'Mathbook v2.0', 19, 54, 'Expressions', 'Advanced Math', 10, 2024, 'October US 2024', 'C', 'If
j
k = 62 and 96j
12xk = 62,
what is the value of x?
A) 1
8
B)
6
31
C) 8
D) 96', '/mathbook-items/book-v2-p19-54.webp', 'a5c3f6f9b5b694214c082c70a09ea18af67bb7f408218a9b9bee2cc3d2a57c2f', 'ready'),
  ('book-v2-p19-55', 'book-v2-p19-55', 'Mathbook v2.0', 19, 55, 'Expressions', 'Advanced Math', 10, 2024, 'October 2024', 'C', 'If 42
x = 7x, what is the value of 7x2?
A) 6
B) 7
C) 42
D) 294', '/mathbook-items/book-v2-p19-55.webp', 'aafddc912ed5ba463be7efea6ce3d2f80502ed8af2c87cfbed5d623b28a73fc1', 'ready'),
  ('book-v2-p20-56', 'book-v2-p20-56', 'Mathbook v2.0', 20, 56, 'Expressions', 'Advanced Math', 10, 2024, 'October 2024', 'D', 'b −72 = x
y
The given equation relates the positive num-
bers b, x, and y. Which equation correctly
expresses x in terms of b and y?
A) x = b −72
y
B) x = by −72
C) x = by −72
y
D) x = by −72y', '/mathbook-items/book-v2-p20-56.webp', '2ce9dc66b1e1fc1f7389c4d1c60896ab6184f701063efef22ae8617cc288eeb7', 'ready'),
  ('book-v2-p20-57', 'book-v2-p20-57', 'Mathbook v2.0', 20, 57, 'Expressions', 'Advanced Math', 10, 2024, 'October US 2024', 'D', 'Which expression is equivalent to
(3nr2 + 4nr) + (8n2r + 2nr)?
A) 11n2r2 + 6nr
B) 11n3r3 + 6n2r2
C) 24n3r3 + 8n2r2
D) 3nr2 + 8n2r + 6nr', '/mathbook-items/book-v2-p20-57.webp', '39a2455c78ca02be62d774a3f2f4cc5f42c007ac59ec0c059734eed6c4d3d232', 'ready'),
  ('book-v2-p20-58', 'book-v2-p20-58', 'Mathbook v2.0', 20, 58, 'Expressions', 'Advanced Math', 10, 2024, 'October US 2024', 'B', 'Which expression is equivalent to 63x2?
A) 63(1 + x2)
B) (7x)(9x)
C) (7x2)(9x2)
D) (63x2)(x)', '/mathbook-items/book-v2-p20-58.webp', '9f397635a0f09f89ef121d891f46b4d1a3117e5e8feb3187d24aadebfb81a06f', 'ready'),
  ('book-v2-p20-59', 'book-v2-p20-59', 'Mathbook v2.0', 20, 59, 'Expressions', 'Advanced Math', 11, 2024, 'November 2024', 'A', 'v = −w
188x
The given equation relates the distinct pos-
itive numbers v, w and x. Which equation
correctly expresses w in terms of v and x?
A) w = −188vx
B) w = −188v
x
C) w = −
x
188v
D) w = v+188x', '/mathbook-items/book-v2-p20-59.webp', '9df198406d830faf9bdab708116487e0a527df6cc5965ab3017c6da9d72cd655', 'ready'),
  ('book-v2-p20-60', 'book-v2-p20-60', 'Mathbook v2.0', 20, 60, 'Expressions', 'Advanced Math', 11, 2024, 'November 2024', 'C', 'One gallon of sealant costs $23 and will
cover 250 square feet of a surface. A deck
has a total surface area of d square feet.
Which of the following represents the cost
c, in dollars, of the sealant needed to cover
the deck twice?
A) c = 250d
23
B) c = 500d
C) c = 23( d
125)
D) c = 23( d', '/mathbook-items/book-v2-p20-60.webp', '999edac3e6f9d8d2ba62dfc391babaa6b3a174073902f99073a10969400c9647', 'curated'),
  ('book-v2-p21-61', 'book-v2-p21-61', 'Mathbook v2.0', 21, 61, 'Expressions', 'Advanced Math', 12, 2024, 'December 2024', 'C', 'PC = N(44 −C)
The given equation relates the variables
P, N, and C. Which expression represents
the value of C for distinct positive values of
P and N?
A) C(N + P)
N
B)
PC
44 −C
C)
44N
N + P
D)
44N
P + 1', '/mathbook-items/book-v2-p21-61.webp', '571bc182f1139f0c3a7663f0760cb042c72fabd0c71827fc6a1e3a0f8a7131a4', 'curated'),
  ('book-v2-p21-62', 'book-v2-p21-62', 'Mathbook v2.0', 21, 62, 'Expressions', 'Advanced Math', 12, 2024, 'December 2024', 'A', '49 = 2K
v2
For an object with a mass of 49 kilograms,
the given equation relates the kinetic energy
K, in joules, of the object to the object’s
speed v, in meters per second, where K and
v are positive. Which equation correctly ex-
presses this object’s speed, in meters per sec-
ond, in terms of the object’s kinetic energy,
in joules?
A) v =
r
2K
49
B) v =
r
49
C) v = 492
2K
D) v = 2K', '/mathbook-items/book-v2-p21-62.webp', 'c7802095e6c576a0af56665d57258999ac819693793e10770b771b7a4400a40a', 'ready'),
  ('book-v2-p21-63', 'book-v2-p21-63', 'Mathbook v2.0', 21, 63, 'Expressions', 'Advanced Math', 12, 2024, 'December 2024', 'B', 'Which expression is equivalent to
158t3 −24t2u?
A) 2t(79t2 −12u)
B) 2t2(79t −12u)
C) 2tu(79t2 −12)
D) 2t2u(79t −12)', '/mathbook-items/book-v2-p21-63.webp', 'ced90362d4da1a737e4a8d587b06ca1c0f19216c178fae059d5bdfee56e8e8c5', 'ready'),
  ('book-v2-p21-64', 'book-v2-p21-64', 'Mathbook v2.0', 21, 64, 'Expressions', 'Advanced Math', 12, 2024, 'December 2024', 'D', 'On average, a certain tree grows 87 centime-
ters every m months. At this rate, which
expression represents the number of cen-
timeters, on average, the tree grows every k
years?
A) 29m
4k
B) 29k
4m
C) 1, 044m
k
D) 1, 044k
m', '/mathbook-items/book-v2-p21-64.webp', '98b438a605592b6782fcc06b87a5aa5a9f327b618041ca4cdaf527cc0f22ade1', 'ready'),
  ('book-v2-p21-65', 'book-v2-p21-65', 'Mathbook v2.0', 21, 65, 'Expressions', 'Advanced Math', 3, 2025, 'March 2025', '29', 'The expression 19x5 + 20x5 −10x5 is equiv-
alent to bx5, where b is a constant. What is
the value of b?', '/mathbook-items/book-v2-p21-65.webp', '427d25dad641d6e71c3e210fb095013fd30fec6a565082890b8e30b4c7c92061', 'ready'),
  ('book-v2-p22-66', 'book-v2-p22-66', 'Mathbook v2.0', 22, 66, 'Expressions', 'Advanced Math', 3, 2025, 'March 2025', 'C', 'Which expression is equivalent to (133y)
1
2,
where y > 1?
A) 133 · √y
B)
√
133 · y
C) √133y
D)
p
(133y)2', '/mathbook-items/book-v2-p22-66.webp', '9573d3d37f16801aae47c441ca53c2bc3b9262388be479a3488cffdcb5965f6d', 'ready'),
  ('book-v2-p22-67', 'book-v2-p22-67', 'Mathbook v2.0', 22, 67, 'Expressions', 'Advanced Math', 3, 2025, 'March US 2025', 'A', 'Which expression is equivalent to
4yz3 + 5yz + 3yz3?
A) 7yz3 + 5yz
B) 7yz6 + 5yz
C) 12yz6
D) 12yz7', '/mathbook-items/book-v2-p22-67.webp', '812189727bdf077bd1b7a60b346cff232028dd6847bc6b45f716582749bd863d', 'ready'),
  ('book-v2-p22-68', 'book-v2-p22-68', 'Mathbook v2.0', 22, 68, 'Expressions', 'Advanced Math', 3, 2025, 'March US 2025', '4', 'If x
y = 76 and cx
4y = 76, what is the value of
c?', '/mathbook-items/book-v2-p22-68.webp', 'fcb16c261a3d5ba45130cef38e7c62eaadb9ee20a6212178069eed49e5ee44c0', 'ready'),
  ('book-v2-p22-69', 'book-v2-p22-69', 'Mathbook v2.0', 22, 69, 'Expressions', 'Advanced Math', 3, 2025, 'March US 2025', 'B', 'If 72
x = 6x, what is the value of 6x2?
A) 432
B) 72
C) 12
D) 6', '/mathbook-items/book-v2-p22-69.webp', '06c522e976343a63e22f62a66490c1ed455f1c088a544936dee298aa7f497bf9', 'ready'),
  ('book-v2-p22-70', 'book-v2-p22-70', 'Mathbook v2.0', 22, 70, 'Expressions', 'Advanced Math', 3, 2025, 'March US 2025', 'A', 'f = (10x)2
7g
The given equation relates the positive num-
bers f, x, and g. Which equation correctly
expresses x in terms of f and g?
A) x =
√7fg
10
B) x = 10√7fg
C) x =
r
7fg
10
D) x = √7fg −10', '/mathbook-items/book-v2-p22-70.webp', '76e706cb23d9ed52c3abae3311d37a0ee53e61565beac09316260be8f54cacb2', 'ready'),
  ('book-v2-p22-71', 'book-v2-p22-71', 'Mathbook v2.0', 22, 71, 'Expressions', 'Advanced Math', 3, 2025, 'March 2025', '8', 'The expression 7x6 + 9x6 −8x6 is equiv-
alent to bx6, where b is a constant. What is
the value of b?', '/mathbook-items/book-v2-p22-71.webp', 'e791f518a499593040d5eeca2d038db776369daeb3d9f43efeffa3b261352a20', 'ready'),
  ('book-v2-p23-72', 'book-v2-p23-72', 'Mathbook v2.0', 23, 72, 'Expressions', 'Advanced Math', 3, 2025, 'March 2025', 'B', 'q −34r = s
The given equation relates the positive num-
bers q, r, and s. Which equation correctly
expresses q in terms of r and s?
A) q = s −34r
B) q = s + 34r
C) q = 34rs
D) q = −s
34r', '/mathbook-items/book-v2-p23-72.webp', 'be127e50b91407df8a0bbe9b752ce311a880dc6ceab920562869564e93c70249', 'ready'),
  ('book-v2-p23-73', 'book-v2-p23-73', 'Mathbook v2.0', 23, 73, 'Expressions', 'Advanced Math', 5, 2025, 'May 2025', 'A', '46
p = 46
q −46
r −46
s
The given equation relates the positive vari-
ables p, q, r, and s. Which of the following
is equivalent to q?
A)
prs
pr + ps + rs
B)
prs
46p + 46r + 46s
C) p + r + s
D) 46(p + r + s)', '/mathbook-items/book-v2-p23-73.webp', 'eae60b12b7bd7c9390babdc3d7767a475573d206705adc7e454b54e25b8cf5bc', 'ready'),
  ('book-v2-p23-74', 'book-v2-p23-74', 'Mathbook v2.0', 23, 74, 'Expressions', 'Advanced Math', 3, 2025, 'March 2025', 'B', 'Which expression is equivalent to 15(x+10)?
A) 15x + 10
B) 15x + 150
C) 15x + 25
D) 15x + 5', '/mathbook-items/book-v2-p23-74.webp', '8f4b033f80d9abfa18b9b896510c4b6fa22fe60b517163c088f97aa00aa40413', 'ready'),
  ('book-v2-p23-75', 'book-v2-p23-75', 'Mathbook v2.0', 23, 75, 'Expressions', 'Advanced Math', 5, 2025, 'May 2025', 'C', 'Which expression is equivalent to
30x2 + 6x + 6?
A) 5x2 + 6x + 6
B) 30x(x + 1)
C) 6(5x2+x+1)
D) 42x2 + x + 1', '/mathbook-items/book-v2-p23-75.webp', '6784756db7cc1974c5246358d3d731909cf38b35379b801fa5641b404e6a3544', 'ready'),
  ('book-v2-p23-76', 'book-v2-p23-76', 'Mathbook v2.0', 23, 76, 'Expressions', 'Advanced Math', 5, 2025, 'May 2025', 'D', 'Which expression is equivalent to
3xy(2x2 + 7y)?
A) 5x3y +10xy2
B) 6x2y + 7y
C) 6x2y + 21xy
D) 6x3y +21xy2', '/mathbook-items/book-v2-p23-76.webp', 'fcbf41b0ecdd1c01289e933b4ebb513fc572c31e004b016db64f7fba03c40c71', 'ready'),
  ('book-v2-p23-77', 'book-v2-p23-77', 'Mathbook v2.0', 23, 77, 'Expressions', 'Advanced Math', 5, 2025, 'May 2025', 'B', 'Which expression is equivalent to
20x2 + 3 + 5x2?
A) 25x4 + 3
B) 25x2 + 3
C) 28x4
D) 28x2', '/mathbook-items/book-v2-p23-77.webp', 'b113dfe3cbf5c2318bd50cb0d585f106e8a62b1fb77188993479429d0604b9cb', 'ready'),
  ('book-v2-p24-78', 'book-v2-p24-78', 'Mathbook v2.0', 24, 78, 'Expressions', 'Advanced Math', 5, 2025, 'May 2025', 'D', 'P = N(34 −C)
The given equation relates the variables P,
N, and C. Which expression represents the
value of C for distinct positive values of P
and N?
A) C + P
N
B) 34 + P
N
C) 34 −P
C
D) 34 −P
N', '/mathbook-items/book-v2-p24-78.webp', '48d88fa3569463dea22d1a861bfe297353a26de7bfc91ad53eb5b20f3277fb60', 'ready'),
  ('book-v2-p24-79', 'book-v2-p24-79', 'Mathbook v2.0', 24, 79, 'Expressions', 'Advanced Math', 5, 2025, 'May 2025', 'B', 'A right rectangular prism has a base area of
56t square centimeters (cm2). The length of
the base of the rectangular prism is 14
3 cm,
and the height of the rectangular prism is 3
cm. Which expression represents the surface
area, in cm2, of the right rectangular prism?
A) 112t + 56
B) 184t + 28
C) 1, 680t + 28
D) 168t', '/mathbook-items/book-v2-p24-79.webp', '3acd2dda0965b36a339a3d3d79ddabed2410f962324ccdee1d03cc16d640761d', 'ready'),
  ('book-v2-p24-80', 'book-v2-p24-80', 'Mathbook v2.0', 24, 80, 'Expressions', 'Advanced Math', 5, 2025, 'May 2025', 'B', 'Which expression is equivalent to
7x5 −6x4 + 9x3?
A) x4(7x −6)
B) x3(7x2 −6x + 9)
C) 9x3(7x2 −6x + 1)
D) 6x5(−6x4 + 9x3 + 1)', '/mathbook-items/book-v2-p24-80.webp', '5bcaba6cf7ef0f1b51ab074507f2c0669e7456f1b8c5188804eafee415707b99', 'ready'),
  ('book-v2-p24-81', 'book-v2-p24-81', 'Mathbook v2.0', 24, 81, 'Expressions', 'Advanced Math', 6, 2025, 'June 2025', 'B', '11m = 7(n + p)
The given equation relates the positive num-
bers m, n, and p. Which equation correctly
gives n in terms of m and p?
A) n =
7p
11m
B) n = 11m
7
−p
C) n = 7(11m) + p
D) n = 11m −7 −p', '/mathbook-items/book-v2-p24-81.webp', '516c9eb42e2350ae320b2f08a4bd5e134b2a5b6bf5804dccf3383ab23be32bf9', 'ready'),
  ('book-v2-p24-82', 'book-v2-p24-82', 'Mathbook v2.0', 24, 82, 'Expressions', 'Advanced Math', 6, 2025, 'June 2025', 'B', 'Which expression is equivalent to
5xy + 30x2y + 35xy2?
A) 5xy(1 + 30x + 35y)
B) 5xy(1 + 6x + 7y)
C) 5xy(30x + 35y)
D) 5xy(6x + 7y)', '/mathbook-items/book-v2-p24-82.webp', '915bfa31922887641c652ba1963966922ccbe23af6de082f1b3319b2ff0591da', 'ready'),
  ('book-v2-p25-83', 'book-v2-p25-83', 'Mathbook v2.0', 25, 83, 'Expressions', 'Advanced Math', 6, 2025, 'June 2025', 'B', 'The kinetic energy K, in joules, of an object
is given by the formula K = 1
2mv2, where m
is the mass of the object, in kilograms, and
v is the velocity of the object, in meters per
second.
If the kinetic energy of a certain
object can be found by using the formula
K = 98v2, what is the mass of the object,
in kilograms?
A) 9,604
B) 196
C) 98
D) 49', '/mathbook-items/book-v2-p25-83.webp', '608f9448162489532c867b70f35eb143bdc214df1363c83ec0b1faf489a93411', 'ready'),
  ('book-v2-p25-84', 'book-v2-p25-84', 'Mathbook v2.0', 25, 84, 'Expressions', 'Advanced Math', 6, 2025, 'June 2025', 'C', 'One gallon of sealant costs $13 and will
cover 300 square feet of a surface. A deck
has a total surface area of d square feet.
Which equation represents the cost c, in
dollars, of the sealant needed to cover the
deck twice?
A) c = 300d
13
B) c = 600d
13
C) c = 13
 d
150

D) c = 13
 d
300
', '/mathbook-items/book-v2-p25-84.webp', 'f57ffa02a8d932705e147fba76dd2bb72736c19bd78a4c6b3b9641614cd7c1fe', 'ready'),
  ('book-v2-p25-85', 'book-v2-p25-85', 'Mathbook v2.0', 25, 85, 'Expressions', 'Advanced Math', 6, 2025, 'June US 2025', 'B', 'Which expression is equivalent to
(5x3 −3x + 8) −(9x6 + 5x −3)?
A) −4x9 −8x −11
B) −9x6 + 5x3 −8x + 11
C) −9x6 + 5x3 + 2x + 5
D) −4x9 −2x + 5', '/mathbook-items/book-v2-p25-85.webp', '4feee94c10c45ecaeb7bd0434126562422b62e4a963bedbceff7aded1566de48', 'ready'),
  ('book-v2-p25-86', 'book-v2-p25-86', 'Mathbook v2.0', 25, 86, 'Expressions', 'Advanced Math', 6, 2025, 'June US 2025', 'B', 'Which expression is equivalent to
2x3 + 8x2y + xy2 + 4y3?
A) (2x2 + 4y)(x + y2)
B) (2x2 + y2)(x + 4y)
C) (2x3 + y2)(x2 + 4y3)
D) (2x3 + y3)(x + 4y)', '/mathbook-items/book-v2-p25-86.webp', '9a5c54788064bcd2e0ed6a883da7a470bbbf17ea9b3516ea700bad9c8dd9a739', 'ready'),
  ('book-v2-p25-87', 'book-v2-p25-87', 'Mathbook v2.0', 25, 87, 'Expressions', 'Advanced Math', 6, 2025, 'June US 2025', 'B', 'b −49 = x
y
The given equation relates the positive num-
bers b, x, and y. Which equation correctly
expresses x in terms of b and y?
A) x = by −49
y
B) x = by −49y
C) x = by −49
D) x = b −49', '/mathbook-items/book-v2-p25-87.webp', '37aa68d83aa0bc5e2b400e5b2969442e0bd04d5a90dd67d54fb4e9b55ae85acf', 'ready'),
  ('book-v2-p26-88', 'book-v2-p26-88', 'Mathbook v2.0', 26, 88, 'Expressions', 'Advanced Math', 6, 2025, 'June US 2025', '1/8', 'If 2a
b = 6.5 and a
bn = 26, what is the value
of n?', '/mathbook-items/book-v2-p26-88.webp', '4da5d38566ef1f023d951cb6dc0e11540edbd6cfd0ed66f3b4f4f1f43840c97a', 'ready'),
  ('book-v2-p26-89', 'book-v2-p26-89', 'Mathbook v2.0', 26, 89, 'Expressions', 'Advanced Math', 6, 2025, 'June US 2025', 'A', 'Which expression is equivalent to 14(x2−6)?
A) 14x2 −84
B) 14x2 −20
C) 14x2 −6
D) 14x2 + 8', '/mathbook-items/book-v2-p26-89.webp', '5e9d636ac5b7c87a5969603aeb41ba096a48471a422df63a3adbdfd33f9ad2e1', 'ready'),
  ('book-v2-p26-90', 'book-v2-p26-90', 'Mathbook v2.0', 26, 90, 'Expressions', 'Advanced Math', 6, 2025, 'June US 2025', 'C', 'One gallon of sealant costs $29 and will
cover 300 square feet of a surface. A deck
has a total surface area of d square feet.
Which equation represents the cost c, in
dollars, of the sealant needed to cover the
deck twice?
A) c = 300d
29
B) c = 600d
29
C) c = 29
 d
150

D) c = 29
 d
', '/mathbook-items/book-v2-p26-90.webp', '6a71ed5113b04b9dd250be77af0fdae13b4aa1cb82c0ae6f6fae0327d891f8e2', 'ready'),
  ('book-v2-p26-91', 'book-v2-p26-91', 'Mathbook v2.0', 26, 91, 'Expressions', 'Advanced Math', 11, 2024, 'November US 2024', 'D', 'A machine makes 9-inch, 8-inch, and 3-inch
parts. During a certain day, the number of
9-inch parts that the machine makes is 4
times the number n of 8-inch parts, and the
number of 3-inch parts is 15. During this
day, the machine makes 100 parts in total.
Which equation represents this situation?
A) 9(4n) + 8n + 3(15) = 100
B) 9n + 8n + 3n = 100
C) 4n + 15 = 100
D) 5n + 15 = 100', '/mathbook-items/book-v2-p26-91.webp', 'c6ae70b842453a463505feb1e03e70fc155389e42d45f9a9bfd17e5b7417355d', 'ready'),
  ('book-v2-p26-92', 'book-v2-p26-92', 'Mathbook v2.0', 26, 92, 'Expressions', 'Advanced Math', 12, 2024, 'December US 2024', 'A', 'Hassan put up wire fencing along each edge
of a rectangular garden with a length of x
feet and a width of y feet. Hassan put up
a total of 44 feet of wire fencing.
Which
equation represents this situation?
A) 2x + 2y = 44
B) x + y = 44
C) 2xy = 44
D) xy = 44', '/mathbook-items/book-v2-p26-92.webp', 'f67d14099942e22bdebd34d33910fc7e92f5ae36c1df38ff57bb95a74797b173', 'ready'),
  ('book-v2-p27-93', 'book-v2-p27-93', 'Mathbook v2.0', 27, 93, 'Expressions', 'Advanced Math', 6, 2025, 'June 2025', 'D', 'A machine makes 8-inch, 5-inch, and 7-inch
parts.
During a certain day, the number
of 8-inch parts that the machine makes is
3 times the number n of 5-inch parts, and
the number of 7-inch parts is 12.
During
this day, the machine makes 100 parts total.
Which equation represents this situation?
A) 8(3n) + 5n + 7(12) = 100
B) 8n + 5n + 7n = 100
C) 3n + 12 = 100
D) 4n + 12 = 100', '/mathbook-items/book-v2-p27-93.webp', 'c6ba483acffbfde2888bd6b29e3f11eb210588fec437cd65c879ff7e19c0725b', 'ready'),
  ('book-v2-p27-94', 'book-v2-p27-94', 'Mathbook v2.0', 27, 94, 'Expressions', 'Advanced Math', 12, 2023, 'December 2023', '0.08', '0.24x2 + 0.56x + 1.52
The given expression can be rewritten as
a(3x2 + 7x + 19), a is a constant.
What
is the value of a?', '/mathbook-items/book-v2-p27-94.webp', '746f8c26dee203cd5581b1f31f2edd9953353d0b90bf60ee9dc7cf275ecc56dc', 'ready'),
  ('book-v2-p31-1', 'book-v2-p31-1', 'Mathbook v2.0', 31, 1, 'Linear Equations', 'Algebra', 3, 2023, 'March US 2023', 'A', 'If (x + 9) −5 = 25, what is the value of
x + 9?
A) 30
B) 21
C) 20
D) 11', '/mathbook-items/book-v2-p31-1.webp', '431066d39084fc8a41c7a27bb808a21d84c0eedcb1ed442ddddd0225f6e1abed', 'ready'),
  ('book-v2-p31-2', 'book-v2-p31-2', 'Mathbook v2.0', 31, 2, 'Linear Equations', 'Algebra', 3, 2023, 'March US 2023', 'A', 'Which equation has no solution?
A) x = x + 1
B) x = 2x + 2
C) x + 1 = x + 1
D) x + 1 = 2x + 2', '/mathbook-items/book-v2-p31-2.webp', '7ce93d8547aa57530decf528fe142838321e6b2aaf1aa5f2170afa18599213f3', 'ready'),
  ('book-v2-p31-3', 'book-v2-p31-3', 'Mathbook v2.0', 31, 3, 'Linear Equations', 'Algebra', 6, 2023, 'June 2023', 'B', 'If 5(x + 1) = 25, what is the value of x + 1?
A) 4
B) 5
C) 19
D) 20', '/mathbook-items/book-v2-p31-3.webp', '536908ffd2fef7035fc5bcd0437cd33e75e38172c1827d31508f298f015abe63', 'ready'),
  ('book-v2-p31-4', 'book-v2-p31-4', 'Mathbook v2.0', 31, 4, 'Linear Equations', 'Algebra', 3, 2023, 'March US 2023', 'D', '|15 −x|−9 = 0
What are all positive solutions to the given
equation?
A) −6 and −24
B) −6 and 24
C) 6 and −24
D) 6 and 24', '/mathbook-items/book-v2-p31-4.webp', '46c1cc64bdfa1dc929ff8193a880ab361865fc1da7190ac59e9c68e0a0afe013', 'ready'),
  ('book-v2-p31-5', 'book-v2-p31-5', 'Mathbook v2.0', 31, 5, 'Linear Equations', 'Algebra', 3, 2023, 'March US 2023', 'A', 'ax −y = bxy
The given equation relates the positive num-
bers a,b,x,and y. Which equation correctly
expresses a in terms of b, x,and y?
A) a = bxy + y
x
B) a = bxy −y
x
C) a =
x
bxy + y
D) a =
x
bxy −y', '/mathbook-items/book-v2-p31-5.webp', '2c82aea826ba68c345af597da6104f8ae1332cd91f5e820093d28bec95471a25', 'ready'),
  ('book-v2-p31-6', 'book-v2-p31-6', 'Mathbook v2.0', 31, 6, 'Linear Equations', 'Algebra', 3, 2023, 'March US 2023', 'B', 'What value of x is the solution to the equa-
tion x + 10 = 3
A) -13
B) -7
C) 7
D) 13', '/mathbook-items/book-v2-p31-6.webp', '75ca15a8bb2496d58183ca555639f93fdc5ad7beba7db7757d0e0384992c639c', 'ready'),
  ('book-v2-p32-7', 'book-v2-p32-7', 'Mathbook v2.0', 32, 7, 'Linear Equations', 'Algebra', 8, 2023, 'August US 2023', 'B', '|3x −12|= 18
What is the sum of the solutions to the given
equation?
A) -2
B) 8
C) 10
D) 12', '/mathbook-items/book-v2-p32-7.webp', 'd7a1ee94f0161f17ebfeec5463394730dbab7ae6995694f1bc4f4f3fdb1a3a7e', 'ready'),
  ('book-v2-p32-8', 'book-v2-p32-8', 'Mathbook v2.0', 32, 8, 'Linear Equations', 'Algebra', 8, 2023, 'August US 2023', '8', '1
3(6y −9) = 13
What value of y satisfies the given equation?', '/mathbook-items/book-v2-p32-8.webp', '8c8fdad64ea58dd16b6ad672467e2c95c9150b0ad471c446be73a6a63cf5b72d', 'ready'),
  ('book-v2-p32-9', 'book-v2-p32-9', 'Mathbook v2.0', 32, 9, 'Linear Equations', 'Algebra', 8, 2023, 'August US 2023', 'A', 'The cost to rent a bus from Company X
is $950 for the first 3 hours and an addi-
tional $50 per hour for each hour after the
first 3 hours. If the total cost to rent the
bus from Company X for t hours is 1, 250,
which equation represents this situation?
A) 950 + 50(t −3) = 1, 250
B) 950 + 50(3t) = 1, 250
C) 950(t −3) + 50t = 1, 250
D) 950(3t) + 50t = 1, 250', '/mathbook-items/book-v2-p32-9.webp', '88f19ce088921f5bf84737f3045ab4b1fe346931e6ea86f73b4b5cca6620a1ff', 'ready'),
  ('book-v2-p32-10', 'book-v2-p32-10', 'Mathbook v2.0', 32, 10, 'Linear Equations', 'Algebra', 8, 2023, 'August US 2023', '9', '6(x −9) = 11(x −9)
what value of x is the solution to the given
equation?', '/mathbook-items/book-v2-p32-10.webp', 'edde4718d089b7803a6ca349fefadeb7cd2b0f67f2488e2797830e55d48778bd', 'ready'),
  ('book-v2-p32-11', 'book-v2-p32-11', 'Mathbook v2.0', 32, 11, 'Linear Equations', 'Algebra', 8, 2023, 'August US 2023', 'B', 'How many solutions does the equation
10x = 10 have?
A) Zero
B) Exactly one
C) Exactly two
D) Infinitely many', '/mathbook-items/book-v2-p32-11.webp', '881d7faabb821a82423720755dccee65a274e7f916aa41eaba95c9e58af74ab6', 'ready'),
  ('book-v2-p32-12', 'book-v2-p32-12', 'Mathbook v2.0', 32, 12, 'Linear Equations', 'Algebra', 11, 2023, 'November 2023', '3/11', '|6x −3|= |5x|
What is the smallest solution to the given
equation?', '/mathbook-items/book-v2-p32-12.webp', '21b5b1766cb8d234c577c6f9bc82a0569cce639a463108a92f6165baddd9f281', 'ready'),
  ('book-v2-p32-13', 'book-v2-p32-13', 'Mathbook v2.0', 32, 13, 'Linear Equations', 'Algebra', 11, 2023, 'November 2023', 'A', '9x + x = 2x + x + 5
Which of the following equations lies the
same solution as the given equation?
A) 7x = 5
B) 7x = −5
C) 11x = 5
D) 11x = −5', '/mathbook-items/book-v2-p32-13.webp', 'b16d1edd0d13257b04224e70dd950449bce99f14b9126c078a9edf76bdc23c10', 'ready'),
  ('book-v2-p33-14', 'book-v2-p33-14', 'Mathbook v2.0', 33, 14, 'Linear Equations', 'Algebra', 12, 2023, 'December 2023', '5', '12x = 65 −x
What value of x is the solution to the given
equation?', '/mathbook-items/book-v2-p33-14.webp', 'eaa49bdccd2cced9c06dfeb7b2cd467da28a2037a8af77ddd9a7065df0cb21d0', 'ready'),
  ('book-v2-p33-15', 'book-v2-p33-15', 'Mathbook v2.0', 33, 15, 'Linear Equations', 'Algebra', 12, 2023, 'December 2023', 'A', 'Gentoo penguins are the fastest swimming-
underwater birds.
A gentoo penguin was
recorded swimming at a rate of 6 meters per
second for 110 meters. For approximately
how many seconds was the penguin recorded
swimming at this rate?
A) 18
B) 50
C) 55
D) 66', '/mathbook-items/book-v2-p33-15.webp', '48387b4f20e61d0203243bc5f375ac60506336aa140df950907965a836cf3ff2', 'ready')
on conflict (source_id) do nothing;

commit;

---
title: "My 2026 Putnam Experience"
date: 2026-12-29
draft: false
tags: ["putnam", "problems", "reflection"]
tabs: true
summary: "Ten bananas, four sessions, and what I tried on each problem."
---

## The day

### Before the exam

I had stocked up on about ten bananas from the Mathey dining hall the day before, partly because I suspected I wouldn't be able to get any food during the exam. As it turned out, ten bananas were nowhere near enough, but I'll get to that.

The exam was on Saturday, December 5, 2026, at 11:00 a.m. in Robertson Hall 100 (Arthur Lewis Auditorium). I arrived at around 10:30 a.m. and quickly settled in.

This was the first year of the new format: four 90-minute sessions with three problems each, instead of the usual two three-hour sessions.

I was somewhat nervous. It had been a while since I'd last sat for a competition, and my fears of inadequacy had kept me from taking the Putnam the year before.

My preparation had been fairly modest. By *preparation*, I essentially mean working through A1 and B1 (occasionally A2 or B2, and I think I even attempted a B5 once, hehe) from most previous years. My main objective was to become comfortable enough with these problems that I could reliably solve each of them in at most 40 minutes.

So I was reasonably confident I wouldn't score zero. That may not sound like much, but the median score the year before was 2 out of 120. That morning, while writing in my journal, I had set myself a target of at least 25 points.

### Session A, 11:00 a.m. to 12:30 p.m.

I was so glad when I saw that [A1](#a1) was a number theory problem. I knew I would be able to get it done fairly quickly, and I ended up completing the solution in about 30 minutes.

The problem was about the differences between elements of a certain set of integers. I showed that all such differences are multiples of 3, and then gave a construction showing that every positive multiple of 3 actually occurs. That makes the answer 675.

With A1 out of the way, I spent the remainder of the session on [A2](#a2).

A2 asks how many sign patterns are possible for eleven nonzero numbers satisfying two linear equations. I tried to construct an argument directly for the case $n=11$, and my reasoning led me to

$$2^{11}-6.$$

This wasn't entirely unreasonable at first glance. For $n=3$ the count is $2=2^3-6$, so a general $2^n-6$ seemed plausible.

However, something about the answer didn't sit right with me. So I tested $n=4$. The count there is 8, and not $2^4-6=10$. After that, I began to suspect that the correct expression was actually

$$2^n-2n.$$

For $n=11$ this gives

$$2^{11}-22=2026,$$

which, of course, looked rather suspiciously appropriate for a competition taking place in 2026. In my experience, competition problems in general occasionally have these amusing coincidences, where the setters try to work the year, or something related to it, into the answer. So I became increasingly convinced that I was onto something.

I started thinking about how to prove it in general, perhaps by induction. Unfortunately, this realisation came with only about ten minutes left in the session. I couldn't find a satisfactory argument in time, and ultimately submitted my $2^{11}-6$ solution.

And 2026 was the right answer.

Pain. ToT. (That's me crying, by the way.)

Then there was A3, an integral inequality, which I couldn't even bring myself to attempt. I simply couldn't find a meaningful starting point, and it was a rather unpleasant reminder of how painfully weak my calculus and analysis toolkit still is. I had spent most of my preparation on number theory and combinatorics, and A3 exposed just how much that left out. Definitely something to address before next year.

Then came a 15-minute break before the next session.

### Session B, 12:45 p.m. to 2:15 p.m.

[B1](#b1) was a probability question about coin flips that came down to a binomial sum. I quickly figured out that the main task was to evaluate

$$\sum_{k=0}^{\lfloor n/4\rfloor}\binom n{4k}$$

and to establish precisely when this sum equals $\frac14\cdot2^n$. It does when $n\equiv2\pmod4$, and it doesn't when $n\equiv0,1,3\pmod4$.

Fortunately, a particularly useful trick came to mind: the roots of unity filter. This resolved the main mathematical difficulty fairly quickly.

Unfortunately, my calculations were much, much longer than they needed to be. I didn't realise that the fourth roots of unity are simply $1,-1,i,-i$. Instead I carried $1,\omega,\omega^2,\omega^3$ through everything and kept using $1+\omega+\omega^2+\omega^3=0$ to simplify. I should have slowed down and tidied my expressions before writing everything up, but the excitement of potentially having solved a second problem got the better of me.

ToT.

I then moved on to [B2](#b2). It defines two sequences using positive integers $r$ and $s$, and asks for which pairs $(r,s)$ a term of the second sequence divides the matching term of the first. I suspected that the trivial solutions, $(r,r)$ and $(r,1)$, were the only ones. That turned out to be correct, but despite trying a number of approaches, I couldn't prove it.

Then there was [B3](#b3). You have a family of sets whose overlaps are all small, and you have to show that one of the sets has at most three elements.

I didn't even attempt it, which, in hindsight, was probably a mistake. At the time I genuinely felt I had no useful machinery for it. Besides, it was B3, and anyone familiar with olympiad or Putnam-style competitions knows that the later problems are usually considerably more difficult.

### The long break, 2:15 p.m. to 4:00 p.m.

I spent most of the break ruminating over the previous problems instead of properly recovering.

I ate my saved bananas with some water, although, in retrospect, I really should have made an effort to leave the exam venue and find some actual food, even if the dining halls were closed by then.

Midway through the break, I had developed a slight headache. I scrolled through Instagram and TikTok for a bit, then tried reviewing some useful tricks and theorems as last-minute preparation for the remaining sessions.

Probably not the most productive use of the break.

### Session C, 4:00 p.m. to 5:30 p.m.

[C1](#c1) looked painfully easy almost immediately. It asks how many ways you can choose five integer exponents, within given bounds, so that a product of factorials equals 1. Once I wrote down the relevant equations and simplified them using the given bounds, it was essentially a casework exercise. The answer is 17751, and I was fairly confident about this one.

By this point, though, my headache was noticeably worse, and I was beginning to feel the effects of the long day.

[C2](#c2) was a completely different story. You are given some distinct positive numbers $r_1,\dots,r_n$, and you have to show that a single $x>0$ puts all the values $\sin(e^{r_ix})$ in increasing order. I had absolutely no clue what to do.

I tried Taylor expansions and looked for clever ways of converting the expressions $\sin(e^{r_ix})$ into polynomial bounds. My hope was to use these bounds to constrain the possible values of $x$, and then perhaps to establish the result by induction, recursively updating the bounds on $x$.

Unfortunately, I couldn't even get past the first step. Lol. I eventually abandoned the problem.

[C3](#c3) takes a large triangle tiled with small ones and colours every vertex black or white. You have to find a long path that stays on one colour. A few possible directions came to mind: Ramsey theory, the pigeonhole principle, and perhaps some probabilistic arguments. However, I couldn't turn any of these ideas into anything useful.

I was mentally exhausted at this point. I tried to take a nap during the 15-minute break, in the hope that it would ease my headache and restore some of my energy. I also finished the last of my bananas.

### Session D, 5:45 p.m. to 7:15 p.m.

I'm not going to lie: I had very little left mentally in the tank by this point.

Consequently, I missed out on solving what was, in hindsight, a fairly accessible [D1](#d1). It has squares sitting side by side under the curve $xy=1$, and asks for the sum of a series built from their side lengths. My main difficulty was constructing the correct recurrence relation. I couldn't get it to work.

[D2](#d2) is about $S_k(n)$, the number of ways to write $n$ as an ordered sum of $k$ integer squares, and the greatest common divisor $d$ of $S_k(1),S_k(2),S_k(3),\dots$. I started with $S_k(1)=2k$, which immediately shows that $d$ divides $2k$.

After testing a few small cases by hand, I initially conjectured that $d$ was exactly $2k$. Testing a bit more showed that $d$ seemed to consist entirely of powers of 2. This led me to conjecture that

$$d=2^{v_2(k)+1},$$

where $v_2(k)$ is the exponent of 2 in the prime factorisation of $k$. This is correct. It wasn't particularly difficult to show that $2^{v_2(k)+1}$ divides $S_k(m)$ for all $m\ge1$.

The remaining difficulty was showing that $d$ has no odd prime factor. In other words, for every odd prime $p$ dividing $k$, I needed some term $S_k(m)$ not divisible by $p$. I tried $S_k(p)$, along with a few other choices of $m$, but I couldn't quite pin down the right argument.

At some point, I also tried to establish the congruence

$$S_k(k)\equiv2^k\pmod{2k}.$$

This would have finished the problem completely. Since $d$ divides both $S_k(1)=2k$ and $S_k(k)$, the Euclidean algorithm would have given

$$d\mid\gcd(2k,2^k)=2^{v_2(k)+1},$$

which, together with the divisibility I already had, is exactly the desired result.

Unfortunately, the congruence is not always true. It holds for every $k$ up to 11 and then fails at $k=12$. I wasted a fair amount of time on this direction before eventually abandoning it, and I ultimately submitted a rather shaky write-up with some handwaving towards the end.

As for D3, I didn't even read it.

### 7:15 p.m.

And then, just like that, it was over. Four sessions, twelve problems, about ten bananas and one stubborn headache later, I was free.

I didn't hang around. I skidaddled straight to the Mathey dining hall, the very place the bananas had come from, and grabbed myself a hearty meal. Actual food, finally!

Then I went immediately to bed.

## After the exam

### The following morning

One hearty meal and one night of sleep later, I woke up feeling refreshed and went back to D1. Painfully, I was able to construct the recurrence almost immediately.

Then I looked at D2 again and realised that the term

$$S_k(p^a),\qquad\text{where }p^a\text{ is the largest power of }p\text{ dividing }k,$$

was precisely what I had been looking for! I had even tried $S_k(p)$ during the exam. That was a frustrating realisation.

### A friend and D2

About three days later, a friend of mine, a graduate student, came up with a remarkably short solution to D2 using generating functions. What made this particularly amusing (and painful) was that I was already familiar with the generating function approach myself. Somehow, it simply hadn't occurred to me to try it during the exam. Once the generating function was written down, the solution path became remarkably clear.

Sigh.

I've included it as a second proof under [D2](#d2).

### A classmate and C1

A prospective math major came up with a really beautiful geometric interpretation of C1. Once you solve the equations, everything depends on just two of the exponents, $c$ and $e$. They represented the possibilities as points of a $101\times201$ lattice grid and observed that the non-solutions form two symmetric triangles cut out of the corners.

![Lattice grid with two symmetric triangles of non-solutions cut off opposite corners](/images/putnam-2026/c1-grid.svg)

So all you have to do is count the grid and take away the two triangles. I found this particularly elegant. I had solved C1 with equations and casework, and seen geometrically, the same count becomes much more transparent. The details are under [C1](#c1).

### B3, the one I skipped

Remember B3, the one I had no useful machinery for?

Looking at it afterwards, I realised that a proof by contradiction immediately gives a useful bound on the sizes of certain intersections. I did eventually find [a solution](#b3), and the key was to represent the sets by incidence vectors. Ironically, that was something in my Combinatorics course this very semester, lol.

So I did have useful machinery for B3 after all.

## The problems

The full statements are in [the exam PDF](https://kskedlaya.org/putnam-archive/2026.pdf), and full solutions to all twelve problems, by Manjul Bhargava, Kiran Kedlaya and Lenny Ng, are on [Kiran Kedlaya's page](https://kskedlaya.org/putnam-archive/2026s.pdf). The statements below are shortened. My solutions to A1, B1 and C1 are more or less equivalent to what I handed in. The solutions to A2, B2, B3, D1 and D2 were written up after the exam. C2 and C3 stop where I got stuck. I didn't try A3 or D3, so they aren't below.

### A1

**The problem.** *Let $S$ be the set of integers $(3a-1)(3b-1)$ with $a,b$ positive integers. How many of $1,2,\dots,2026$ are a difference of two elements of $S$?*

**In the exam.** I worked modulo $3$, then looked for a construction. It took about 30 minutes, and I handed in a complete solution.

**My solution.** The answer is $675$.

Every element of $S$ satisfies $(3a-1)(3b-1)\equiv(-1)(-1)=1\pmod3$. So the difference of two elements of $S$ is a multiple of $3$.

Conversely, every positive multiple of $3$ occurs. Let $m\ge1$ and consider

$$5(3m+2)\qquad\text{and}\qquad2(6m+5).$$

The numbers $5$, $3m+2$, $2$ and $6m+5$ are positive and congruent to $2$ modulo $3$, so both products are in $S$. Their difference is

$$5(3m+2)-2(6m+5)=(15m+10)-(12m+10)=3m.$$

So the integers that work are exactly the multiples of $3$, and there are $\lfloor2026/3\rfloor=675$ of them.

**Another way.** Here is another way to see that every positive multiple of $3$ occurs. Taking $a=1$ shows that $S$ contains every number $6b-2$, that is, $4,10,16,22,28,\dots$

- Subtracting $4$ from $10,16,22,\dots$ gives $6,12,18,\dots$, all the even multiples of $3$.
- Subtracting $25=5\cdot5\in S$ from $28,34,40,\dots$ gives $3,9,15,\dots$, all the odd multiples of $3$.

### A2

**The problem.** *Nonzero reals $x_1,\dots,x_{11}$ satisfy $\sum x_i=0$ and $\sum i\,x_i=0$. How many patterns of signs are possible?*

**In the exam.** I tried a direct argument for $11$ variables and handed in $2^{11}-6$, which is wrong. Small cases led me to $2^n-2n$, but with only about ten minutes left.

**Where $2^{11}-6$ came from.** I could not keep my scratch work, so this is from memory. There are $2^{11}$ sign patterns, and some are easy to rule out.

- All signs equal. The sum cannot be $0$. This removes $2$ patterns.
- Only the last sign differs, as in $(+,\dots,+,-)$. The first equation gives $|x_{11}|=x_1+\dots+x_{10}$. The second gives $11|x_{11}|=x_1+2x_2+\dots+10x_{10}$, which is less than $11(x_1+\dots+x_{10})=11|x_{11}|$, a contradiction. With the flipped pattern, this removes $2$ more.
- Only the first sign differs. This fails in the same way and removes another $2$.

I assumed that everything else was possible, which gives $2^{11}-6$.

That assumption is wrong. The same obstruction applies whenever the signs switch exactly once, wherever the switch is. For $n=3$ the list above happens to be complete, but for $n=4$ it misses $(+,+,-,-)$ and $(-,-,+,+)$. For $n=11$ it misses the patterns that switch after position $2,3,\dots,9$. There are $16$ of these, and $2^{11}-6-16=2026$.

**Post-exam solution.** The answer is $2026$. More generally, for $n\ge3$ variables it is $2^n-2n$.

Say that a pattern has a *sign change* wherever two neighbouring signs differ.

**Claim.** A pattern of length $n\ge3$ is possible if and only if it has at least two sign changes.

*Proof of the claim.* If there is no sign change, all the $x_i$ have the same sign and their sum is not $0$.

Suppose there is exactly one sign change, between positions $k$ and $k+1$. Subtracting $k+\frac12$ times the first equation from the second gives

$$\sum_{i=1}^n\left(i-k-\tfrac12\right)x_i=0.$$

The factor $i-k-\frac12$ is negative for $i\le k$ and positive for $i\ge k+1$, so it changes sign exactly where $x_i$ does. Every term is therefore nonzero with the same sign, and the sum cannot be $0$.

It remains to show that every pattern with at least two sign changes is possible. We use induction on $n$.

First consider the patterns $(s,-s,\dots,-s,s)$, where only the two end entries have sign $s$. Take

$$x_1=x_n=(n-2)s,\qquad x_2=\dots=x_{n-1}=-2s.$$

The sum is $2(n-2)s-2(n-2)s=0$. The values are symmetric about the middle position, so $\sum i\,x_i=\frac{n+1}2\sum x_i=0$ as well. This covers $n=3$, where these are the only patterns with two sign changes.

Now let $n\ge4$, and take any other pattern with at least two sign changes. Deleting an end entry removes at most one sign change. If both deletions left fewer than two, the pattern would have exactly two sign changes, one at each end, and we have just dealt with that case. So we can delete the first or the last entry and still have at least two.

Suppose it is the first. By induction there are nonzero $x_2,\dots,x_n$ with the correct signs and

$$\sum_{i=2}^nx_i=0,\qquad\sum_{i=2}^n(i-1)x_i=0.$$

Adding these gives $\sum_{i=2}^n i\,x_i=0$, so $(0,x_2,\dots,x_n)$ satisfies both original equations. Let $s_1$ be the sign we want in the first position, and add

$$\varepsilon s_1(1,-2,1,0,\dots,0),\qquad\varepsilon>0.$$

This vector also satisfies both equations, since $1-2+1=0$ and $1-4+3=0$. The first entry becomes $\varepsilon s_1$, and for small $\varepsilon$ the signs of $x_2$ and $x_3$ do not change. So the pattern is possible.

If it is the last entry, we do the same at the other end with $(0,\dots,0,1,-2,1)$. This proves the claim.

For example, $(+,-,+,+)$ comes from $(+,-,+)$, with solution $(1,-2,1)$. Adding $\frac14(0,1,-2,1)$ to $(1,-2,1,0)$ gives $\left(1,-\frac74,\frac12,\frac14\right)$.

Now we count. There are $2^n$ patterns. Of these, $2$ have no sign change and $2(n-1)$ have exactly one: choose the first sign and the place where it switches. So the number of possible patterns is

$$2^n-2-2(n-1)=2^n-2n,$$

and for $n=11$ this is $2048-22=2026$.

### B1

**The problem.** *Flip a fair coin $n$ times. For which $n$ is the probability $P_n$ that the number of heads is a multiple of $4$ exactly $\frac14$?*

**In the exam.** I used a roots of unity filter, but carried $\omega$ through everything instead of its actual value. I handed in a complete solution, the long way round.

**My solution.** This is the same argument with the actual values put in. The answer is all $n\equiv2\pmod4$.

There are $\binom nj$ outcomes with exactly $j$ heads, so

$$P_n=\frac1{2^n}\sum_{k\ge0}\binom n{4k}.$$

The fourth roots of unity are $1,i,-1,-i$, and for every integer $j\ge0$

$$\frac{1^j+i^j+(-1)^j+(-i)^j}4=\begin{cases}1,&4\mid j,\\0,&4\nmid j.\end{cases}$$

Multiply by $\binom nj$ and sum over $j$. By the binomial theorem, $\sum_j\binom njz^j=(1+z)^n$, so

$$\sum_{k\ge0}\binom n{4k}=\frac{2^n+(1+i)^n+0^n+(1-i)^n}4.$$

Since $n\ge1$, the term $0^n$ vanishes. Since $(1+i)^n$ and $(1-i)^n$ are complex conjugates, their sum is $2\operatorname{Re}(1+i)^n$. Therefore

$$P_n=\frac14+\frac{\operatorname{Re}(1+i)^n}{2^{n+1}},$$

and $P_n=\frac14$ if and only if $\operatorname{Re}(1+i)^n=0$.

Now $(1+i)^2=2i$, so $(1+i)^4=-4$. Write $n=4q+r$ with $0\le r\le3$. Then

$$(1+i)^n=(-4)^q(1+i)^r.$$

The factor $(-4)^q$ is real and nonzero, so only $(1+i)^r$ matters.

- $r=0$: $(1+i)^0=1$, with real part $1$.
- $r=1$: $(1+i)^1=1+i$, with real part $1$.
- $r=2$: $(1+i)^2=2i$, with real part $0$.
- $r=3$: $(1+i)^3=-2+2i$, with real part $-2$.

The real part is $0$ only when $r=2$. Hence $P_n=\frac14$ if and only if $n\equiv2\pmod4$.

### B2

**The problem.** *Let $a_0=b_0=0$, $a_n=r^2a_{n-1}+1$ and $b_n=rs\,b_{n-1}+1$. For which positive integers $(r,s)$ is there an $n\ge2$ with $b_n\mid a_n$?*

**In the exam.** I suspected that the trivial pairs $(r,r)$ and $(r,1)$ were the only ones. That is correct, but I had no proof to hand in.

**Post-exam solution.** The answer is exactly the pairs with $r=s$ or $s=1$.

If $r=s$, the two sequences are identical, so $b_n\mid a_n$ for every $n$. If $s=1$, then

$$a_3=r^4+r^2+1=(r^2+r+1)(r^2-r+1)=(r^2-r+1)\,b_3,$$

so $n=3$ works.

Now suppose that $s\ne r$ and $s\ge2$, and that $b_n\mid a_n$ for some $n\ge2$. If $s>r$, then $b_n>a_n>0$, which is impossible. So $1<s<r$.

Both sequences are geometric sums:

$$(r^2-1)\,a_n=r^{2n}-1,\qquad(rs-1)\,b_n=r^ns^n-1.$$

Since $b_n$ divides $a_n$, we have $r^{2n}\equiv1$ and $r^ns^n\equiv1\pmod{b_n}$. It follows that, modulo $b_n$,

$$r^n\equiv r^n\cdot r^ns^n=r^{2n}s^n\equiv s^n\qquad\text{and}\qquad s^{2n}\equiv r^ns^n\equiv1.$$

So $b_n$ divides both $r^n-s^n$ and $s^{2n}-1$. Both are positive because $1<s<r$, so $b_n$ is at most each of them.

For $n\ge2$ we also have $b_n>(rs)^{n-1}$. Therefore

$$(rs)^{n-1}<r^n\qquad\text{and}\qquad(rs)^{n-1}<s^{2n},$$

which simplify to $s^{n-1}<r$ and $r^{n-1}<s^{n+1}$. Combining these,

$$s^{(n-1)^2}<r^{n-1}<s^{n+1}.$$

Hence $(n-1)^2<n+1$, that is, $n(n-3)<0$, so $n=2$.

In that case $b_2=rs+1$ divides $a_2=r^2+1$, so it also divides

$$r(rs+1)-s(r^2+1)=r-s.$$

But $0<r-s<rs+1$, a contradiction.

### B3

**The problem.** *$F$ is a family of $n$ distinct nonempty subsets of $\{1,\dots,n\}$ with $|S\cap T|\le\frac79\cdot\frac{|S||T|}n$ for all distinct $S,T\in F$. Show that some set in $F$ has at most three elements.*

**In the exam.** I skipped it.

**Post-exam solution.** The idea is to represent the sets by incidence vectors.

Suppose, for contradiction, that every set in $F$ has at least $4$ elements.

For $S\in F$, let $v_S\in\mathbb R^n$ be the vector with entry $\frac1{|S|}$ in position $i$ if $i\in S$, and $0$ otherwise. The entries of $v_S$ sum to $1$. For distinct $S,T\in F$ the hypothesis gives

$$v_S\cdot v_T=\frac{|S\cap T|}{|S|\,|T|}\le\frac7{9n},\qquad\text{while}\qquad v_S\cdot v_S=\frac1{|S|}.$$

Let $V=\sum_{S\in F}v_S$. There are $n$ sets, so the $n$ entries of $V$ sum to $n$, and Cauchy–Schwarz gives $V\cdot V\ge n$. Expanding $V\cdot V$,

$$n\le\sum_{S\in F}\frac1{|S|}+n(n-1)\cdot\frac7{9n}=\sum_{S\in F}\frac1{|S|}+\frac{7(n-1)}9.\tag{1}$$

Suppose first that $n<28$. Every set has at least $4$ elements, so $\sum\frac1{|S|}\le\frac n4$, and (1) gives

$$n\le\frac n4+\frac{7(n-1)}9.$$

This rearranges to $n\ge28$, a contradiction.

Now suppose that $n\ge28$. If $S$ and $T$ are distinct sets in $F$ with exactly $4$ elements, then

$$|S\cap T|\le\frac79\cdot\frac{16}n\le\frac49<1,$$

so $S$ and $T$ are disjoint. Hence at most $\frac n4$ sets in $F$ have $4$ elements, and all the others have at least $5$. Therefore

$$\sum_{S\in F}\frac1{|S|}\le\frac n4\cdot\frac14+\frac{3n}4\cdot\frac15=\frac{17n}{80},$$

and (1) gives

$$n\le\frac{17n}{80}+\frac{7n}9-\frac79=\frac{713n}{720}-\frac79<n,$$

a contradiction. So some set in $F$ has at most three elements.

### C1

**The problem.** *How many quintuples $(a,b,c,d,e)$ of integers from $-100$ to $100$ satisfy $(2!)^a(3!)^b(4!)^c(5!)^d(6!)^e=1$?*

**In the exam.** I wrote down the equations for the exponents, simplified them with the bounds, and finished by casework. I handed in a complete solution.

**My solution.** The answer is $17751$. We have

$$2!=2,\quad3!=2\cdot3,\quad4!=2^3\cdot3,\quad5!=2^3\cdot3\cdot5,\quad6!=2^4\cdot3^2\cdot5.$$

The product equals $1$ if and only if the exponents of $2$, $3$ and $5$ are all $0$:

$$\begin{aligned}a+b+3c+3d+4e&=0,\\b+c+d+2e&=0,\\d+e&=0.\end{aligned}$$

The last equation gives $d=-e$. The second then gives $b=-(c+e)$, and the first gives $a=-2c$. So every solution has the form

$$(a,b,c,d,e)=(-2c,\,-(c+e),\,c,\,-e,\,e),$$

and it is determined by $c$ and $e$.

All five numbers must lie between $-100$ and $100$. This is equivalent to

$$|c|\le50,\qquad|e|\le100,\qquad|c+e|\le100,$$

where the first condition comes from $a=-2c$ and the last from $b$.

Fix $c$ and count the possible values of $e$.

- If $c\ge0$, then $e$ runs from $-100$ to $100-c$, which gives $201-c$ values.
- If $c<0$, then $e$ runs from $-100-c$ to $100$, which gives $201+c$ values.

In both cases there are $201-|c|$ values, so the total is

$$\sum_{c=-50}^{50}(201-|c|)=101\cdot201-2(1+2+\dots+50)=20301-2550=17751.$$

**Another way.** This is my classmate's geometric count. The picture is in [After the exam](#after-the-exam). The pairs $(c,e)$ with $|c|\le50$ and $|e|\le100$ form a $101\times201$ grid, and the condition $|c+e|\le100$ cuts two triangles off opposite corners. They are swapped by $(c,e)\mapsto(-c,-e)$, so they contain equally many points. In the top right one, the column $c=j$ contains the points with $100-j<e\le100$, which is $j$ points. So each triangle contains $1+2+\dots+50=1275$ points, and the count is $20301-2\cdot1275=17751$.

### C2

**The problem.** *Given distinct positive reals $r_1,\dots,r_n$, prove that some $x>0$ satisfies $\sin(e^{r_1x})<\sin(e^{r_2x})<\dots<\sin(e^{r_nx})$.*

**In the exam.** I tried to turn the sines into polynomial bounds with Taylor expansions, but couldn't get past the first step. I had no solution to hand in.

### C3

**The problem.** *A triangle of side $n$ is tiled with $n^2$ unit triangles, and each vertex is black or white. Show that some path along the edges, with all its vertices the same colour, visits at least $\lceil2n/3\rceil+1$ vertices without repeating any.*

**In the exam.** I thought about Ramsey theory, the pigeonhole principle and probabilistic arguments. None of them led anywhere useful, and I had no solution to hand in.

### D1

**The problem.** *Squares $Q_1,Q_2,\dots$ sit side by side under the hyperbola $xy=1$ as shown, and $s_i$ is the side of $Q_i$. Show that $\sum s_is_{i+1}^2$ converges, and find its sum.*

![Squares side by side on the x-axis, each with its top right corner on the curve xy = 1](/images/putnam-2026/d1-squares.svg)

**In the exam.** I looked for a recurrence for the $s_i$ but couldn't construct the right one. I had no solution to hand in.

**Post-exam solution.** The sum is $1$.

Let $t_i=s_1+\dots+s_i$. The top right corner of $Q_i$ is $(t_i,s_i)$, and it lies on $xy=1$, so $t_i=\frac1{s_i}$. Since $t_{i+1}=t_i+s_{i+1}$,

$$\frac1{s_{i+1}}=\frac1{s_i}+s_{i+1}.$$

Multiplying by $s_is_{i+1}$ and rearranging gives

$$s_is_{i+1}^2=s_i-s_{i+1}.$$

So the series telescopes:

$$\sum_{i=1}^Ns_is_{i+1}^2=s_1-s_{N+1}.$$

The corner of $Q_1$ is $(s_1,s_1)$, so $s_1^2=1$ and $s_1=1$.

It remains to show that $s_N\to0$. The sequence $t_N$ is increasing. If it were bounded by some $M$, then $s_i=\frac1{t_i}\ge\frac1M$ for every $i$, and so $t_N\ge\frac NM$ for every $N$, a contradiction. So $t_N\to\infty$ and $s_N=\frac1{t_N}\to0$.

Hence the series converges and its sum is $1$.

### D2

**The problem.** *Let $S_k(n)$ be the number of integer solutions of $x_1^2+\dots+x_k^2=n$, and let $d$ be the greatest common divisor of $S_k(1),S_k(2),\dots$ Prove that $d-1$ divides the sum of the divisors of $k$.*

**In the exam.** I had the right value, $d=2^{v_2(k)+1}$, and showed that it divides every $S_k(m)$. I couldn't rule out odd primes, so I handed in a shaky write-up.

**Post-exam solution.** Write $k=2^vu$ with $u$ odd.

**Lemma.** $d=2^{v+1}$.

*Proof.* The solutions of $x_1^2+\dots+x_k^2=1$ have one coordinate equal to $\pm1$ and the rest equal to $0$. So $S_k(1)=2k$, and $d\mid2k$.

We first show that $2^{v+1}$ divides $S_k(m)$ for every $m\ge1$. Let $N_j$ be the number of solutions of $y_1^2+\dots+y_j^2=m$ in positive integers. A solution counted by $S_k(m)$ with exactly $j$ nonzero coordinates is determined by the positions of these coordinates, their absolute values and their signs. Since $m\ge1$, we have $j\ge1$, and so

$$S_k(m)=\sum_{j=1}^k2^j\binom kjN_j.$$

From $j\binom kj=k\binom{k-1}{j-1}$ we get $v_2\binom kj\ge v-v_2(j)$. Also $2^{v_2(j)}\le j<2^j$, so $v_2(j)\le j-1$. Hence

$$v_2\left(2^j\binom kj\right)\ge j+v-v_2(j)\ge v+1,$$

and every term of the sum is divisible by $2^{v+1}$.

Next we show that no odd prime divides $d$. Suppose that an odd prime $p$ divides $d$. Then $p\mid2k$, so $p\mid k$. Write $k=p^a\ell$ with $p\nmid\ell$. We will show that $p\nmid S_k(p^a)$, which is a contradiction.

Arrange the $k$ coordinates in a table with $p^a$ rows and $\ell$ columns. Shifting the rows cyclically permutes the solutions of $\sum x_i^2=p^a$. Applying the shift $p^a$ times changes nothing, so every orbit has size dividing $p^a$. So each orbit has size $1$ or a multiple of $p$, and modulo $p$ only the orbits of size $1$ count. These are the tables whose rows are all equal. If the common row is $(y_1,\dots,y_\ell)$, then

$$p^a(y_1^2+\dots+y_\ell^2)=p^a,\qquad\text{so}\qquad y_1^2+\dots+y_\ell^2=1,$$

which has $2\ell$ solutions. Hence

$$S_k(p^a)\equiv2\ell\not\equiv0\pmod p.$$

So $d$ divides $2k=2^{v+1}u$ and has no odd prime factor, which gives $d\mid2^{v+1}$. We have already shown that $2^{v+1}\mid d$. Hence $d=2^{v+1}$, which proves the lemma.

Now let $\sigma(k)$ be the sum of the positive divisors of $k$. Since $\sigma$ is multiplicative,

$$\sigma(k)=\sigma(2^v)\,\sigma(u)=(2^{v+1}-1)\,\sigma(u)=(d-1)\,\sigma(u).$$

So $d-1$ divides $\sigma(k)$.

**Another way.** This is my friend's generating function proof of the lemma. Let

$$\theta(q)=\sum_{x\in\mathbb Z}q^{x^2}=1+2q+2q^4+2q^9+\cdots.$$

Expanding the product of $k$ copies of $\theta(q)$, the coefficient of $q^n$ counts the solutions of $x_1^2+\dots+x_k^2=n$. So

$$\theta(q)^k=1+\sum_{n\ge1}S_k(n)q^n.$$

Write $\theta(q)=1+2\varphi(q)$ with $\varphi(q)=q+q^4+q^9+\cdots$. Then

$$\theta(q)^k=1+\sum_{j=1}^k2^j\binom kj\varphi(q)^j,$$

and $2^{v+1}$ divides every $2^j\binom kj$, as before. So $2^{v+1}\mid d$.

Suppose that an odd prime $p$ divides $d$. Then $\theta(q)^k\equiv1\pmod p$. Also $p\mid S_k(1)=2k$, so we can write $k=p^a\ell$ with $a\ge1$ and $p\nmid\ell$. For a power series $g$ with integer coefficients, $g(q)^p\equiv g(q^p)\pmod p$. Applying this $a$ times,

$$\theta(q)^k=\bigl(\theta(q)^{p^a}\bigr)^\ell\equiv\theta\bigl(q^{p^a}\bigr)^\ell=1+2\ell q^{p^a}+\cdots\pmod p.$$

Since $2\ell\not\equiv0\pmod p$, this is a contradiction.

So $d$ divides $2k$, has no odd prime factor and is divisible by $2^{v+1}$. Hence $d=2^{v+1}$.

## Looking back

### What went well

I believe I had complete solutions to A1, B1 and C1. The official results aren't out yet, but my own estimate is around 30 points, which would put me above my target of 25. I'm reasonably happy with that.

More generally, I was pleased that I could recognise and use some good techniques under competition conditions. The roots of unity filter in B1 was particularly satisfying.

I also think my preparation did its job in one important respect: I was comfortable approaching the more accessible problems, and A1, B1 and C1 all came fairly quickly once I saw the idea.

### What I'd do differently

The most obvious thing is food. I ought to have eaten an actual meal during the long break and made a more deliberate effort to conserve my mental stamina. By the final session, fatigue was clearly affecting my ability to think, and D1 was a particularly painful illustration of this. Tapping out towards the end isn't something I want to accept as inevitable, so I'm deliberately working on my stamina before next year.

Not everything can be blamed on the bananas, though. In B1 I had the right idea, but I never stopped to ask what the fourth roots of unity actually were. A minute spent simplifying would have saved me a lot of writing.

Then there is B3, which I never gave a chance. Even if I couldn't have solved it, a few minutes spent exploring the problem might have revealed something useful. My tendency to dismiss later problems because of their position on the paper is worth addressing. At the very least, I should read every problem, D3 included.

With the problems I did attempt, I want to be more systematic about small cases. I think I should make a habit of checking at least five of them, whenever feasible, before settling on a conjecture. A2 is a good reminder of why this matters. If I had tested $n=4$ earlier, I would have had more than ten minutes to look for a proof.

D2 taught me the other side of that lesson. A few more cases corrected my first conjecture, but the congruence I got stuck on survives all the way to $k=11$. Small cases can kill a wrong idea, but they can't prove a right one.

D2 also showed me how easily I get attached to the first approach that seems promising. I generally like experimenting with different representations of a problem, and yet I somehow failed to consider generating functions. I need to become better at recognising when a familiar tool might be useful.

### What I'm working on for next year

My main priority is expanding my mathematical toolbox. I'm currently getting more comfortable with techniques beyond the relatively standard ones I relied on this year. That means building a broader collection of useful theorems and techniques, and practising problems that require more than the usual A1/A2/B1/B2 toolkit. I'm also spending more time looking at the same problem in different ways. My classmate's picture for C1 and my friend's generating function for D2 were both nice reminders of how much a second perspective can help.

I'm also strengthening my calculus and analysis foundations, so that my preparation isn't so heavily concentrated in number theory and combinatorics that I become helpless when a problem like A3 comes along.

At the same time, I'm adjusting my preparation to the new format. Rather than concentrating almost exclusively on the earlier problems, I'm practising across the full range of difficulty. I'm also designing more realistic mock exams that force me to manage my time, energy and attention across all four sessions.

Overall, I'm reasonably satisfied with this year's experience. I came back after missing the previous year, I believe I reached the target I had set for myself, and, perhaps more importantly, I identified several weaknesses in both my mathematical approach and my exam strategy.

There is quite a bit of work to do before next year.

---

*Note: I made some edits to this post after December 29, for better organization and less clutter, as I value simplicity and clarity in most things. The content is still very much the same, however.*

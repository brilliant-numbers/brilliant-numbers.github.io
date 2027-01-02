---
title: "The 2027 puzzles: answers"
date: 2027-01-02
draft: false
tags: ["problems"]
summary: "Two squares, three squares and consecutive primes, with a short Python program."
---

In [my New Year post](/blog/happy-new-year-2027/), I asked three questions about 2027. Here are the answers.

If you're still trying them, stop here and come back later!

## 1. Can you write 2027 as a sum of two perfect squares?

**No.**

The trick is to look at remainders when you divide by 4. An even number squared leaves $0$, and an odd number squared leaves $1$:

$$
(2k)^2=4k^2,
$$

$$
(2k+1)^2=4(k^2+k)+1.
$$

So a sum of two squares can only leave $0$, $1$ or $2$. But

$$
2027=4\cdot506+3,
$$

which leaves $3$. So it can't be done.

### Why not divide by 3?

It's a natural thing to try, and the start looks promising. Every perfect square leaves $0$ or $1$ when you divide by 3, and 2027 leaves $2$.

But we're adding *two* squares, so look at every possible pair of remainders:

- $0+0=0$
- $0+1=1$
- $1+1=2$

The last one is the problem. Two squares that each leave $1$ add up to something that leaves $2$, which is exactly what 2027 leaves. So dividing by 3 doesn't rule 2027 out.

For a real example, take 29. It also leaves $2$ when you divide by 3, and yet it is a sum of two squares:

$$
29=25+4=5^2+2^2.
$$

So "it leaves $2$ when you divide by 3" can't be the reason 2027 fails. With 4, the pairs give $0$, $1$ and $2$, but never $3$. That gap is what makes the proof work.

## 2. Can you do it with three?

**Yes.** The quickest way is to notice that $45^2=2025$, so

$$
2027=45^2+1^2+1^2.
$$

One of you pretty much found $43^2+13^2+3^2$ in the comments, which I loved.

If you ignore the order, there are six ways in total. Here are the other four:

- $41^2+15^2+11^2$
- $31^2+29^2+15^2$
- $35^2+21^2+19^2$
- $31^2+25^2+21^2$

Notice that the first question needed an argument, but this one only needed an example. Remainders can show that something is impossible. They can't, by themselves, show that it's possible. Passing the check is *necessary*, but it isn't *sufficient*.

It's like being odd and being prime. A prime bigger than 2 must be odd, so being odd is necessary. But 9 is odd, and $9=3\cdot3$.

## 3. Can you write it as a sum of two or more consecutive primes?

**Yes, and in two ways!**

You could try every possible run of primes, but there's a cleverer way. Think about the average.

If $n$ consecutive primes add up to 2027, their average is $\frac{2027}{n}$. So they must sit around that number, and for each $n$ we know where to look.

We can cut down $n$ too:

- **$n$ must be odd.** An even number of odd primes has an even sum, but 2027 is odd. The only way around this is to start from 2, but that misses too: the first 33 primes add up to 1988, and the first 34 add up to 2127.
- **$n$ is at most 33.** Even the 34 smallest primes add up to 2127, which is already too big.

Now, for each $n$:

1. Take $n$ consecutive primes around $\frac{2027}{n}$ and add them.
2. If the sum is too small, slide up by one prime. If it's too big, slide down.
3. Stop when you hit 2027, or jump past it.

Sliding up always makes the sum bigger, so each $n$ has at most one answer.

### The two answers

For $n=15$, the average is about $135.1$, and the primes around it work:

$101+103+107+109+113+127+131+137+139+149+151+157+163+167+173=2027$.

For $n=25$, the average is about $81.1$, and it works again. These are all the primes from 29 to 139:

$29+31+37+41+43+47+53+59+61+67+71+73+79+83+89+97+101+103+107+109+113+127+131+137+139=2027$.

### Python, way 1: use the average

You can do this by hand with some patience, but a short program does it instantly. We've shown that $n$ must be odd and at most 33, so it only tries $n=3,5,7,\dots,33$.

```python
TARGET = 2027

def is_prime(m):
    if m < 2:
        return False
    for d in range(2, int(m**0.5) + 1):
        if m % d == 0:
            return False
    return True

primes = [p for p in range(2, TARGET) if is_prime(p)]

for n in range(3, 34, 2):  # odd n only
    average = TARGET / n

    # Start with n primes centred near the average.
    below = sum(1 for p in primes if p < average)
    start = max(0, below - n // 2)
    total = sum(primes[start:start + n])

    # Too small: slide up by one prime.
    while total < TARGET:
        total += primes[start + n] - primes[start]
        start += 1

    # Too big: slide down by one prime.
    while total > TARGET and start > 0:
        start -= 1
        total += primes[start] - primes[start + n]

    if total == TARGET:
        print(n, primes[start:start + n])
```

It prints exactly two lines, one for $n=15$ and one for $n=25$.

### Python, way 2: a sliding window

There's an even shorter way for a computer, and it doesn't need $n$ or the average at all.

Keep one run of consecutive primes and its sum. Add the next prime at the top. Whenever the sum goes past 2027, drop primes from the bottom until it doesn't. Each time the sum is exactly 2027, we have an answer.

This uses the same `TARGET` and `primes` as before:

```python
start = 0
total = 0

for end in range(len(primes)):
    # Add the next prime at the top.
    total += primes[end]

    # Too big: drop primes from the bottom.
    while total > TARGET:
        total -= primes[start]
        start += 1

    if total == TARGET:
        print(end - start + 1, primes[start:end + 1])
```

It finds the same two answers, this time with $n=25$ first, because it starts from the small primes.

Why can't it miss one? All the primes are positive, so adding one always makes the sum bigger and dropping one always makes it smaller. We only drop a prime when the run is already too big, and adding more primes on top would only make it worse. So no answer is ever thrown away.

The first way is better by hand, because it tells you where to look. The second is better for a computer, because it goes through the primes just once.

Thank you to everyone who tried! If you have a different way of doing any of these, leave it in the comments.

# Amer Karim - Surds and Indices

The surds and indices part of the Thanawiya algebra course as a working page: simplifying a surd,
multiplying two surds, writing a denominator with a surd in it as a whole number, and the index laws for
negative powers, fractional powers, the power of a power, and which exponent gives a value.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **Simplifying a surd**: pulls the largest square out, so root 72 is written 6 root 2 and root 200 is
  10 root 2, with a prime left under the root and zero handled as zero.
- **Multiplying two surds**: root 6 times root 15 is 3 root 10, with the answer simplified rather than
  left as root 90.
- **Rationalising**: `1/(a + root b)` written as `(a - root b)/(a^2 - b)`, with the conjugate's sign
  shown and the denominator worked out, and a refusal when b is a perfect square of a, which would put a
  zero in the denominator.
- **Negative indices**: `a^-n = 1/a^n`, including the case where a minus is already in the exponent,
  which is not applied twice.
- **Fractional indices**: `a^(p/q)` as the qth root of a to the p, so 16 to the three halves is 64 and
  27 to two thirds is 9, with an even root of a negative number refused because it is not real.
- **The power of a power**: `(a^m)^n = a^(mn)`.
- **Which exponent**: `a^x = v` solved as `log v / log a`, giving three for two to what gives eight and a
  half for four to a half gives two, with a base of one or less than zero refused.
- Refusals: a negative under a square root, a non-whole count under the root, an even root of a negative
  base, a zero denominator, and a base of one where an exponent is being looked for.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/surds-and-indices.test.mjs` - the suite.

## License

MIT, Amer Karim.
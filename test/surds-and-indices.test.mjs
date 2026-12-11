import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const S = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("pulling the largest square out of a surd", () => {
  assert.deepEqual(S.simplifySurd(72), { outside: 6, inside: 2 }, "seventy two is thirty six times two");
  assert.deepEqual(S.simplifySurd(8), { outside: 2, inside: 2 });
  assert.deepEqual(S.simplifySurd(50), { outside: 5, inside: 2 });
  assert.deepEqual(S.simplifySurd(12), { outside: 2, inside: 3 });
  assert.deepEqual(S.simplifySurd(7), { outside: 1, inside: 7 }, "a prime stays under the root");
  assert.deepEqual(S.simplifySurd(1), { outside: 1, inside: 1 });
  assert.deepEqual(S.simplifySurd(0), { outside: 0, inside: 1 });
  assert.deepEqual(S.simplifySurd(200), { outside: 10, inside: 2 });
  assert.throws(() => S.simplifySurd(-4), /عدد سالب/);
  assert.throws(() => S.simplifySurd(2.5), /عدد صحيح/);
});

test("the product of two surds", () => {
  assert.deepEqual(S.surdProduct(2, 8), { outside: 4, inside: 1 }, "root two times root eight is four");
  assert.deepEqual(S.surdProduct(3, 12), { outside: 6, inside: 1 });
  assert.deepEqual(S.surdProduct(2, 3), { outside: 1, inside: 6 }, "nothing to pull out");
  assert.deepEqual(S.surdProduct(6, 15), { outside: 3, inside: 10 }, "ninety is nine times ten");
  assert.throws(() => S.surdProduct(-2, 8), /عدد سالب/);
});

test("rationalising a denominator of the form a plus root b", () => {
  const r = S.rationalise(3, 5);
  assert.equal(r.numeratorA, 3);
  assert.equal(r.numeratorB, -1, "the conjugate changes the sign of the root");
  assert.equal(r.denominator, 4, "nine minus five");
  assert.equal(S.rationalise(4, 7).denominator, 9);
  assert.throws(() => S.rationalise(3, 9), /بيطلع صفر/, "a perfect square makes the denominator zero");
});

test("negative indices", () => {
  close(S.negativePower(2, 3), 0.125, 1e-12, "two to the minus three");
  close(S.negativePower(10, 2), 0.01, 1e-12, "ten to the minus two");
  close(S.negativePower(5, 0), 1, 1e-12, "any power of zero is one");
  close(S.negativePower(2, -3), 0.125, 1e-12, "a minus already there is not doubled");
  assert.throws(() => S.negativePower(0, 2), /قسمة على صفر/);
});

test("fractional indices", () => {
  close(S.fractionalPower(16, 3, 2), 64, 1e-9, "sixteen to the three halves");
  close(S.fractionalPower(8, 1, 3), 2, 1e-12, "the cube root of eight");
  close(S.fractionalPower(27, 2, 3), 9, 1e-12, "twenty seven to two thirds");
  close(S.fractionalPower(4, -1, 2), 0.5, 1e-12, "a negative fractional power");
  close(S.fractionalPower(0, 1, 3), 0, 1e-12, "the cube root of zero");
  assert.throws(() => S.fractionalPower(-8, 1, 2), /جذر زوجي/);
  assert.throws(() => S.fractionalPower(8, 1, 0), /مينفعش يكون صفر/);
});

test("the power of a power, and which exponent gives a value", () => {
  close(S.powerOfPower(2, 3, 2), 64, 1e-12, "two cubed then squared");
  close(S.powerOfPower(3, 2, 3), 729, 1e-9, "nine cubed");
  assert.equal(S.solveForExponent(2, 8), 3, "two to what gives eight");
  assert.equal(S.solveForExponent(3, 81), 4);
  assert.equal(S.solveForExponent(5, 1), 0, "anything to the zero is one");
  close(S.solveForExponent(4, 2), 0.5, 1e-12, "four to a half is two");
  assert.throws(() => S.solveForExponent(1, 8), /الأساس واحد/);
  assert.throws(() => S.solveForExponent(0, 8), /أكبر من صفر/);
  assert.throws(() => S.solveForExponent(2, -8), /أكبر من صفر/);
});
// Amer Karim Surds and Indices - simplifying surds, rationalising a denominator, and the index laws (no DOM)
(function (root) {
  'use strict';

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function whole(v, name) {
    var n = real(v, name);
    if (n !== Math.round(n)) throw new Error(name + ' لازم يكون عدد صحيح');
    return n;
  }
  function tidy(x) { return Math.round(x * 1e9) / 1e9; }

  // The largest square that divides n, pulled out of the root: 72 -> 6 root 2.
  function simplifySurd(n) {
    var v = whole(n, 'العدد تحت الجذر');
    if (v < 0) throw new Error('الجذر التربيعي لعدد سالب مش عدد حقيقي');
    var outside = 1, inside = v;
    for (var f = 2; f * f <= inside; f++) {
      while (inside % (f * f) === 0) { outside *= f; inside /= f * f; }
    }
    if (v === 0) return { outside: 0, inside: 1 };
    return { outside: outside, inside: inside };
  }

  // root(a) times root(b) as a simplified surd.
  function surdProduct(a, b) {
    var x = whole(a, 'العدد الأول تحت الجذر');
    var y = whole(b, 'العدد الثاني تحت الجذر');
    if (x < 0 || y < 0) throw new Error('الجذر التربيعي لعدد سالب مش عدد حقيقي');
    return simplifySurd(x * y);
  }

  // 1 / (a + root b) written with a whole denominator: (a - root b) / (a^2 - b).
  function rationalise(a, b) {
    var p = real(a, 'الجزء الصحيح');
    var r = whole(b, 'العدد تحت الجذر');
    if (r < 0) throw new Error('الجذر التربيعي لعدد سالب مش عدد حقيقي');
    var den = tidy(p * p - r);
    if (den === 0) throw new Error('المقام بيطلع صفر، فالتعبير مش متعرف');
    return { numeratorA: p, numeratorB: -1, denominator: den };
  }

  // A power with a negative index: a^-n = 1 / a^n.
  function negativePower(base, n) {
    var a = real(base, 'الأساس');
    var k = whole(n, 'الأس');
    if (a === 0) throw new Error('مفيش قسمة على صفر');
    return tidy(Math.pow(a, -Math.abs(k)));
  }

  // A power written as a fraction: a^(p/q) is the qth root of a to the p.
  function fractionalPower(base, numerator, denominator) {
    var a = real(base, 'الأساس');
    var p = whole(numerator, 'البسط');
    var q = whole(denominator, 'المقام');
    if (q === 0) throw new Error('المقام مينفعش يكون صفر');
    if (a < 0 && Math.abs(q) % 2 === 0) throw new Error('جذر زوجي لعدد سالب مش عدد حقيقي');
    return tidy(Math.pow(a, p / q));
  }

  // The power of a power: (a^m)^n = a^(mn).
  function powerOfPower(base, m, n) {
    var a = real(base, 'الأساس');
    var x = real(m, 'الأس الأول');
    var y = real(n, 'الأس الثاني');
    return tidy(Math.pow(a, x * y));
  }

  // Which power of a base gives a value: 2^x = 8 means x = 3.
  function solveForExponent(base, value) {
    var b = real(base, 'الأساس');
    var v = real(value, 'القيمة');
    if (b <= 0) throw new Error('الأساس لازم يكون أكبر من صفر');
    if (b === 1) throw new Error('الأساس واحد، فمفيش أس هيوصل لأي قيمة تانية');
    if (v <= 0) throw new Error('القيمة لازم تكون أكبر من صفر');
    return tidy(Math.log(v) / Math.log(b));
  }

  var api = {
    simplifySurd: simplifySurd,
    surdProduct: surdProduct,
    rationalise: rationalise,
    negativePower: negativePower,
    fractionalPower: fractionalPower,
    powerOfPower: powerOfPower,
    solveForExponent: solveForExponent
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.SurdsAndIndices = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
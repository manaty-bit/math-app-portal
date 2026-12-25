// DIFF DRILL only. The shared exact parser accepts a third (optional) handler
// for sin/cos/tan. Other courses can keep using the ordinary two-argument judge.
const diffJudge = (() => {
  const abs = a => a < 0n ? -a : a;
  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }

  // Split each polynomial into a signed integer content and a primitive part.
  // This only chooses a *candidate* common angle. Algebraically different angles
  // are kept separate by atom(), even where their integer contents coincide.
  function split(poly) {
    const entries = [...poly].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
    if (!entries.length) return [0n, ''];
    let n = entries.reduce((d, [, k]) => gcd(d, abs(k)), 0n);
    if (entries[0][1] < 0n) n = -n;
    return [n, entries.map(([key, k]) => key + ':' + (k / n)).join(';')];
  }

  function collect(angles, families, kind, v, ops) {
    const [a, top] = split(v[0]), [b, bottom] = split(v[1]);
    const sign = a * b < 0n ? -1 : 1;
    const divisor = gcd(abs(a), abs(b));
    let n = divisor ? abs(a) / divisor : 1n;
    let d = divisor ? abs(b) / divisor : 1n;
    if (!n || !d || n > 4096n || d > 4096n) n = d = 1n;
    const id = top + '/' + bottom;
    let family = families.get(id);
    if (!family) families.set(id, family = { num: n, den: d });
    family.num = gcd(family.num, n);
    const den = family.den / gcd(family.den, d) * d;
    family.den = den > 4096n ? 0n : den;
    angles.push({ n, d, sign, family });
    return ops.atom(kind, v);
  }

  // Exact rational parametrization. Write the actual argument as m*u, use
  // z = tan(u/2) and expand cos(m*u)+i*sin(m*u) = (1+i*z)^(2m)/(1+z²)^m.
  // No floating-point sampling or tolerance. Every call uses its actual v/m
  // as the atom argument. The cap only limits recognition of large multiples.
  function expand(angle, kind, v, ops) {
    const { atom, scalar, val, plus, times, invert, ipow } = ops;
    const k = scalar(v);
    if (k && k[0] === 0n) return val(kind === 'O' ? 1 : 0);
    const { n, d, sign, family } = angle;
    const ratio = n * family.den / (d * family.num);
    const m = sign * (ratio >= 1n && ratio <= 12n ? Number(ratio) : 1);
    const z = atom('diffHalfAngle', times(v, invert(val(m))));
    const unit = val(1);
    let c = unit, s = val(0);
    for (let k = 0; k < 2 * Math.abs(m); k++) {
      [c, s] = [plus(c, times(s, z), -1n), plus(s, times(c, z))];
    }
    if (m < 0) s = ops.negative(s);
    if (kind === 'T') return times(s, invert(c));
    const denominator = ipow(plus(unit, times(z, z)), Math.abs(m));
    return times(kind === 'S' ? s : c, invert(denominator));
  }

  function compare(input, row) {
    if (!/\\(?:sin|cos|tan)/.test(input + row.ans)) return judge(input, row);
    const angles = [], families = new Map();
    const first = judge(input, row, (p, v, ops) => collect(angles, families, p, v, ops));
    if (!angles.length || first[0] === 0) return first;
    let i = 0;
    const exact = judge(input, row, (p, v, ops) => expand(angles[i++], p, v, ops));
    // Retain a directly recognized expression when expansion exceeded the
    // existing parser's work limit. A zero denominator remains ungradable.
    if (exact[0] === 0 && exact[1] === '式を整理してから入力してね。') return first;
    return exact;
  }

  return function diffJudge(raw, row) {
    const input = String(raw ?? '').trim().replace(/(^|[^\\a-zA-Z])(sin|cos|tan|log|ln|sqrt)(?=[^a-zA-Z]|[xyt]|$)/g, '$1\\$2');
    if (!input || /\\placeholder|\{\s*\}/.test(input)) return [0, '入力途中の部分やかっこを確認しよう。'];
    const first = compare(input, row);
    if (first[0] !== 1) {
      for (const ans of row.alt || []) {
        if (compare(input, { ...row, ans })[0] === 1) return [1];
      }
    }
    return first;
  };
})();

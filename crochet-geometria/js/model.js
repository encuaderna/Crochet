/*
 * model.js — Modelo geométrico de una pieza tejida en vueltas (rondas).
 *
 * Idea central: cada vuelta n es un anillo cuyo borde exterior está a una
 * distancia geodésica r_n = n·h del centro (h = alto del punto) y cuya longitud
 * es C_n = S_n·w (S_n = puntos de la vuelta, w = ancho del punto).
 *
 * En coordenadas polares geodésicas, la curvatura de Gauss de una superficie
 * cumple K(r) = −C''(r) / C(r) (ecuación de Jacobi). Discretizada:
 *     K_n ≈ −(C_{n+1} − 2·C_n + C_{n−1}) / (h² · C_n)
 * En un plano C = 2πr (K = 0); en una esfera de radio R, C = 2πR·sin(r/R)
 * (K = 1/R²); en el plano hiperbólico, C = 2πR·sinh(r/R) (K = −1/R²).
 *
 * Sin dependencias. Funciona en navegador (window.CG.model) y en Node.
 */
(function (root) {
  'use strict';

  var TAU = 2 * Math.PI;

  // Proporción alto/ancho típica de cada punto (valores aproximados; varían
  // según la persona: por eso existe la calculadora de muestra).
  var STITCHES = {
    sc:  { ratio: 0.95 }, // punto bajo
    hdc: { ratio: 1.5 },  // medio punto alto
    dc:  { ratio: 1.9 }   // punto alto
  };

  // Ancho aproximado de un punto bajo con tensión media (cm).
  var YARNS = {
    fine:   { w: 0.45 },
    medium: { w: 0.65 },
    bulky:  { w: 0.95 }
  };

  // tau: fracción de longitud que el tejido puede estirarse o encogerse sin
  // ondular ni fruncir. Valores ilustrativos, no mediciones de laboratorio.
  var FIBERS = {
    cotton:  { tau: 0.03 },
    acrylic: { tau: 0.06 },
    wool:    { tau: 0.10 },
    stretch: { tau: 0.16 }
  };

  var TENSIONS = {
    loose:  { scale: 1.15, tauMul: 1.25 },
    medium: { scale: 1.0,  tauMul: 1.0 },
    tight:  { scale: 0.88, tauMul: 0.7 }
  };

  var MAX_STITCHES = 3000;
  var MAX_ROUNDS = 60;

  function defaultProject() {
    return {
      version: 1,
      name: '',
      start: 6,
      stitch: 'sc',
      yarn: 'medium',
      fiber: 'acrylic',
      tension: 'medium',
      gauge: null, // {w, h} en cm si la persona midió su muestra
      rounds: [6, 6, 6, 6, 6, 6, 6] // aumentos (+) o disminuciones (−) de las vueltas 2..N
    };
  }

  /** Medidas efectivas del punto según hilo, tensión y tipo de punto. */
  function stitchSize(p) {
    if (p.gauge && p.gauge.w > 0 && p.gauge.h > 0) {
      return { w: p.gauge.w, h: p.gauge.h, ratio: p.gauge.h / p.gauge.w, custom: true };
    }
    var t = TENSIONS[p.tension] || TENSIONS.medium;
    var y = YARNS[p.yarn] || YARNS.medium;
    var s = STITCHES[p.stitch] || STITCHES.sc;
    var w = y.w * t.scale;
    return { w: w, h: w * s.ratio, ratio: s.ratio, custom: false };
  }

  function tolerance(p) {
    var f = FIBERS[p.fiber] || FIBERS.acrylic;
    var t = TENSIONS[p.tension] || TENSIONS.medium;
    return f.tau * t.tauMul;
  }

  /** Aumentos por vuelta que mantienen plano un círculo: 2π·h/w. */
  function flatIncreases(p) {
    var s = stitchSize(p);
    return TAU * s.h / s.w;
  }

  /** Limita un cambio k para que la vuelta sea tejible. */
  function clampChange(prev, k) {
    var min = -Math.floor(prev / 2);
    var max = Math.min(prev, MAX_STITCHES - prev);
    k = Math.round(k);
    if (k < min) k = min;
    if (k > max) k = max;
    return k;
  }

  /** Cuenta de puntos por vuelta (S_1..S_N), corrigiendo cambios imposibles. */
  function counts(p) {
    var S = [Math.max(1, Math.min(48, Math.round(p.start)))];
    var fixed = [];
    for (var i = 0; i < p.rounds.length && i < MAX_ROUNDS - 1; i++) {
      var prev = S[S.length - 1];
      var k = clampChange(prev, p.rounds[i]);
      fixed.push(k);
      S.push(prev + k);
      if (prev + k <= 0) break;
    }
    return { S: S, changes: fixed };
  }

  /**
   * Análisis completo: medidas, curvatura, clasificación y forma 3D
   * (superficie de revolución; cuando sobra tejido, ondas cualitativas).
   */
  function analyze(p) {
    var size = stitchSize(p);
    var tau = tolerance(p);
    var c = counts(p);
    var S = c.S, N = S.length, w = size.w, h = size.h;
    var C = [0];
    for (var i = 0; i < N; i++) C.push(S[i] * w); // C[n] = vuelta n (1..N)

    var rounds = [];
    var rho = [0], z = [0];
    for (var n = 1; n <= N; n++) {
      var r = n * h;
      var slope = (C[n] - C[n - 1]) / h; // dC/dr; 2π si es localmente plano
      var K = null;
      if (n < N) K = -(C[n + 1] - 2 * C[n] + C[n - 1]) / (h * h * C[n]);
      var kappa = K === null ? null : K * r * r; // curvatura sin unidades

      // Encaje como superficie de revolución.
      var target = C[n] / TAU;
      var drho = target - rho[n - 1];
      var state, ruffle = 0, rhoN, dz;
      if (drho > h) {
        rhoN = rho[n - 1] + h; dz = 0;
        var q = target / rhoN;
        if (q > 1 + tau) { state = 'ruffle'; ruffle = q; }
        else state = 'flat';
      } else if (drho < -h) {
        rhoN = rho[n - 1] - h; dz = 0;
        state = (rhoN - target) / Math.max(rhoN, 1e-6) > tau ? 'pucker' : 'closing';
      } else {
        rhoN = target;
        dz = Math.sqrt(Math.max(0, h * h - drho * drho));
        if (Math.abs(slope - TAU) <= TAU * tau) state = 'flat';
        else if (slope > TAU) state = 'ruffle';
        else if (slope < -0.15 * TAU) state = 'closing';
        else if (slope <= 0.15 * TAU) state = 'wall';
        else state = 'rising';
      }
      rho.push(Math.max(0, rhoN));
      z.push(z[n - 1] + dz);

      // Lectura de la curvatura local.
      var curv = 'unknown';
      if (kappa !== null) {
        if (kappa > 0.08) curv = 'positive';
        else if (kappa < -0.08) curv = 'negative';
        else curv = 'zero';
      }

      rounds.push({
        n: n,
        stitches: S[n - 1],
        change: n === 1 ? S[0] : c.changes[n - 2],
        radius: r,
        length: C[n],
        flatLength: TAU * r,
        excess: (C[n] - TAU * r) / (TAU * r),
        slope: slope,
        K: K,
        kappa: kappa,
        curvature: curv,
        state: state,
        rho: rho[n],
        z: z[n],
        ruffle: ruffle
      });
    }

    var apexDeficit = TAU - C[1] / h; // >0: cono; ≈0: plano; <0: exceso en el centro
    var last = rounds[N - 1];
    return {
      size: size,
      tau: tau,
      flatInc: TAU * h / w,
      apexDeficit: apexDeficit,
      rounds: rounds,
      totalStitches: S.reduce(function (a, b) { return a + b; }, 0),
      height: last.z,
      maxDiameter: 2 * Math.max.apply(null, rho),
      shape: classifyShape(rounds, apexDeficit, tau)
    };
  }

  function classifyShape(rounds, apex, tau) {
    var counts = { flat: 0, rising: 0, ruffle: 0, closing: 0, pucker: 0, wall: 0 };
    rounds.forEach(function (r) { counts[r.state] = (counts[r.state] || 0) + 1; });
    var N = rounds.length;
    var last = rounds[N - 1];
    var maxS = Math.max.apply(null, rounds.map(function (r) { return r.stitches; }));
    var closed = last.stitches <= Math.max(6, maxS * 0.35) && counts.closing > 0;
    if (counts.pucker > 0) return 'pucker';
    if (counts.ruffle >= Math.max(2, N * 0.3)) {
      var negR = rounds.filter(function (r) { return r.curvature === 'negative'; }).length;
      return negR >= N * 0.3 ? 'hyperbolic' : 'fan';
    }
    if (closed && counts.rising + counts.closing >= N * 0.5) return 'sphere';
    if (counts.flat >= N * 0.7) return 'disc';
    var pos = rounds.filter(function (r) { return r.curvature === 'positive'; }).length;
    var neg = rounds.filter(function (r) { return r.curvature === 'negative'; }).length;
    if (neg >= N * 0.4 && counts.rising >= N * 0.4) return 'trumpet';
    var zero = rounds.filter(function (r) { return r.curvature === 'zero'; }).length;
    if (counts.wall >= N * 0.4 && counts.closing === 0) return 'cylinder';
    if (pos > N * 0.4) return 'bowl';
    if (zero >= N * 0.6 && apex > TAU * tau) return 'cone';
    return 'mixed';
  }

  /* ---------- Presets (los patrones salen de la geometría) ---------- */

  function presetDisc(p, N) {
    var f = Math.round(flatIncreases(p));
    p.start = Math.max(3, f);
    p.rounds = []; for (var i = 1; i < N; i++) p.rounds.push(f);
    return p;
  }

  function presetSphere(p, N) {
    var s = stitchSize(p);
    var R = N * s.h / Math.PI; // la circunferencia vuelve a cero en r = πR
    var S = [];
    for (var n = 1; n <= N; n++) {
      var L = TAU * R * Math.sin(n * s.h / R);
      S.push(Math.max(n === N ? 0 : 3, Math.round(L / s.w)));
    }
    S[N - 1] = Math.min(S[N - 1], Math.max(3, Math.round(S[N - 2] / 2)));
    p.start = Math.max(3, S[0]);
    p.rounds = [];
    for (var j = 1; j < N; j++) p.rounds.push(S[j] - (j === 1 ? p.start : S[j - 1]));
    return p;
  }

  function presetCone(p, N) {
    var f = flatIncreases(p);
    var k = Math.max(1, Math.round(f / 2));
    p.start = Math.max(3, k);
    p.rounds = []; for (var i = 1; i < N; i++) p.rounds.push(k);
    return p;
  }

  function presetCylinder(p, N) {
    var f = Math.round(flatIncreases(p));
    p.start = Math.max(3, f);
    p.rounds = [f, f];
    for (var i = 3; i < N; i++) p.rounds.push(0);
    return p;
  }

  /** Plano hiperbólico: C(r) = 2πR·sinh(r/R), con R = 2,5 alturas de punto. */
  function presetHyperbolic(p, N) {
    var s = stitchSize(p);
    var R = 2.5 * s.h;
    var S = [];
    for (var n = 1; n <= N; n++) {
      S.push(Math.min(MAX_STITCHES, Math.max(3, Math.round(TAU * R * Math.sinh(n * s.h / R) / s.w))));
    }
    p.start = S[0];
    p.rounds = [];
    for (var j = 1; j < N; j++) p.rounds.push(clampChange(S[j - 1], S[j] - S[j - 1]));
    return p;
  }

  /** Regla rápida: el mismo cambio en todas las vueltas, o 1 aumento cada `every` puntos. */
  function applyRule(p, rule, value, N) {
    p.rounds = [];
    var prev = p.start;
    for (var i = 1; i < N; i++) {
      var k = rule === 'proportional' ? Math.max(1, Math.floor(prev / Math.max(2, value))) : value;
      k = clampChange(prev, k);
      p.rounds.push(k); prev += k;
      if (prev <= 0 || prev >= MAX_STITCHES) break;
    }
    return p;
  }

  /* ---------- Distribución de aumentos y disminuciones ---------- */

  /**
   * Describe una vuelta como grupos repetidos.
   * Devuelve {kind, k, plain, rep, rest, types[]}; types marca cada punto
   * resultante: 'n' normal, 'i' parte de un aumento, 'd' disminución.
   */
  function roundPlan(prev, k) {
    var types = [];
    if (k === 0) {
      for (var a = 0; a < prev; a++) types.push('n');
      return { kind: 'plain', k: 0, types: types };
    }
    if (k > 0) {
      if (k >= prev) {
        for (var b = 0; b < prev; b++) types.push('i', 'i');
        return { kind: 'incAll', k: prev, types: types };
      }
      var base = Math.floor(prev / k), rest = prev - base * k;
      for (var g = 0; g < k; g++) {
        for (var x = 0; x < base - 1; x++) types.push('n');
        types.push('i', 'i');
      }
      for (var y = 0; y < rest; y++) types.push('n');
      return { kind: 'inc', k: k, plain: base - 1, rest: rest, types: types };
    }
    var d = -k;
    var baseD = Math.floor(prev / d), restD = prev - baseD * d;
    for (var gd = 0; gd < d; gd++) {
      for (var xd = 0; xd < baseD - 2; xd++) types.push('n');
      types.push('d');
    }
    for (var yd = 0; yd < restD; yd++) types.push('n');
    return { kind: 'dec', k: d, plain: baseD - 2, rest: restD, types: types };
  }

  var api = {
    TAU: TAU, STITCHES: STITCHES, YARNS: YARNS, FIBERS: FIBERS, TENSIONS: TENSIONS,
    MAX_ROUNDS: MAX_ROUNDS, MAX_STITCHES: MAX_STITCHES,
    defaultProject: defaultProject, stitchSize: stitchSize, tolerance: tolerance,
    flatIncreases: flatIncreases, clampChange: clampChange, counts: counts,
    analyze: analyze, roundPlan: roundPlan, applyRule: applyRule,
    presets: {
      disc: presetDisc, sphere: presetSphere, cone: presetCone,
      cylinder: presetCylinder, hyperbolic: presetHyperbolic
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CG = root.CG || {};
  root.CG.model = api;
})(typeof window !== 'undefined' ? window : globalThis);

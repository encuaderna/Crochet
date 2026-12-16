/*
 * render.js — Dibujo de la figura: vista 3D (proyección ortográfica, giro
 * manual, sin animación), perfil y diagrama de vueltas. También genera SVG.
 */
(function (root) {
  'use strict';
  var TAU = Math.PI * 2;

  function css(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function palette() {
    return {
      bg: css('--fig-bg'), ink: css('--text'), muted: css('--muted'), grid: css('--line'),
      flat: css('--st-flat'), rising: css('--st-rising'), wall: css('--st-wall'),
      closing: css('--st-closing'), ruffle: css('--st-ruffle'), pucker: css('--st-pucker'),
      inc: css('--st-inc'), dec: css('--st-dec'), plain: css('--muted'), sel: css('--text')
    };
  }

  // Patrones de línea: el estado no se comunica solo con color.
  var DASH = { flat: [], rising: [], wall: [], closing: [8, 4], ruffle: [3, 3], pucker: [1, 4] };

  function setupCanvas(canvas) {
    var ratio = window.devicePixelRatio || 1;
    var rect = canvas.getBoundingClientRect();
    var W = Math.max(280, Math.round(rect.width));
    var H = Math.max(240, Math.round(rect.height));
    canvas.width = Math.round(W * ratio);
    canvas.height = Math.round(H * ratio);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { ctx: ctx, W: W, H: H };
  }

  /* ---------------- Vista 3D ---------------- */

  function ringPoints(rd, h, seg) {
    var pts = [];
    var a = 0, m = 0;
    if (rd.ruffle > 1 && rd.rho > 0) {
      var need = rd.rho * Math.sqrt(2 * (rd.ruffle * rd.ruffle - 1));
      a = Math.min(need / 3, 1.5 * h);
      m = Math.min(64, Math.max(3, Math.ceil(need / Math.max(a, 1e-6))));
    }
    var n = Math.max(seg, m * 8);
    for (var i = 0; i <= n; i++) {
      var t = i / n * TAU;
      pts.push([rd.rho * Math.cos(t), rd.rho * Math.sin(t), rd.z + a * Math.sin(m * t)]);
    }
    return pts;
  }

  function draw3D(canvas, an, opt) {
    var s = setupCanvas(canvas), ctx = s.ctx, W = s.W, H = s.H, P = palette();
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var yaw = (opt.yaw || 0) * Math.PI / 180, pitch = (opt.pitch || 0) * Math.PI / 180;
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    var zc = an.height / 2;
    var h = an.size.h;
    var rings = [{ rho: 0, z: 0, ruffle: 0, state: 'flat', n: 0 }].concat(an.rounds);
    var extent = 1e-6;
    var all = rings.map(function (rd) {
      var pts = ringPoints(rd, h, 72);
      pts.forEach(function (p) {
        extent = Math.max(extent, Math.hypot(p[0], p[1], p[2] - zc));
      });
      return pts;
    });
    var scale = 0.44 * Math.min(W, H) / extent;
    function proj(p) {
      var x = p[0] * cy - p[1] * sy, y = p[0] * sy + p[1] * cy, z = p[2] - zc;
      var y2 = y * cp - z * sp, z2 = y * sp + z * cp; // inclinación
      return [W / 2 + x * scale, H / 2 - z2 * scale, y2];
    }
    var lw = opt.thick ? 3 : 1.6;
    var segs = [];
    all.forEach(function (pts, idx) {
      if (idx === 0) return;
      var rd = rings[idx];
      var q = pts.map(proj);
      for (var i = 0; i < q.length - 1; i++) {
        segs.push({ a: q[i], b: q[i + 1], d: (q[i][2] + q[i + 1][2]) / 2, st: rd.state, sel: rd.n === opt.selected });
      }
    });
    // Meridianos cada 30°: unen puntos equivalentes de vueltas consecutivas.
    for (var k = 0; k < 12; k++) {
      for (var r = 1; r < all.length; r++) {
        var A = all[r - 1], B = all[r];
        var ia = Math.round(k / 12 * (A.length - 1)), ib = Math.round(k / 12 * (B.length - 1));
        var pa = proj(A[ia]), pb = proj(B[ib]);
        segs.push({ a: pa, b: pb, d: (pa[2] + pb[2]) / 2, st: 'meridian' });
      }
    }
    segs.sort(function (u, v) { return u.d - v.d; }); // de atrás hacia adelante
    var dmax = extent * scale || 1;
    segs.forEach(function (sg) {
      var back = sg.d < 0;
      ctx.globalAlpha = back ? 0.35 : 1;
      if (sg.st === 'meridian') {
        ctx.strokeStyle = P.grid; ctx.lineWidth = lw * 0.6; ctx.setLineDash([]);
      } else {
        ctx.strokeStyle = sg.sel ? P.sel : P[sg.st] || P.ink;
        ctx.lineWidth = sg.sel ? lw * 2 : lw;
        ctx.setLineDash(DASH[sg.st] || []);
      }
      ctx.beginPath(); ctx.moveTo(sg.a[0], sg.a[1]); ctx.lineTo(sg.b[0], sg.b[1]); ctx.stroke();
    });
    ctx.globalAlpha = 1; ctx.setLineDash([]);
    void dmax;
  }

  /* ---------------- Perfil ---------------- */

  function drawProfile(canvas, an, opt) {
    var s = setupCanvas(canvas), ctx = s.ctx, W = s.W, H = s.H, P = palette();
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var pts = [{ rho: 0, z: 0, state: 'flat', n: 0 }].concat(an.rounds);
    var maxR = Math.max.apply(null, pts.map(function (p) { return p.rho; })) || 1;
    var maxZ = Math.max(an.height, 1e-6);
    var pad = 48;
    var sc = Math.min((W - 2 * pad) / (2 * maxR), (H - 2 * pad) / Math.max(maxZ, maxR * 0.3));
    var ox = W / 2, oy = H - pad;
    var lw = opt.thick ? 3 : 2;
    // Ejes
    ctx.strokeStyle = P.grid; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(ox, oy + 8); ctx.lineTo(ox, pad - 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pad / 2, oy); ctx.lineTo(W - pad / 2, oy); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = P.muted; ctx.font = '13px system-ui, sans-serif';
    ctx.fillText('0', ox - 4, oy + 20);
    ctx.fillText(fmtCm(maxR) + ' cm', ox + maxR * sc - 20, oy + 20);
    if (maxZ > 0.05) {
      ctx.strokeStyle = P.grid; ctx.setLineDash([2, 4]);
      ctx.beginPath(); ctx.moveTo(pad / 2, oy - maxZ * sc); ctx.lineTo(ox - maxR * sc, oy - maxZ * sc); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillText(fmtCm(maxZ) + ' cm', pad / 2, oy - maxZ * sc - 6);
    }
    [-1, 1].forEach(function (side) {
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i];
        ctx.strokeStyle = b.n === opt.selected ? P.sel : P[b.state] || P.ink;
        ctx.lineWidth = b.n === opt.selected ? lw * 2 : lw;
        ctx.setLineDash(DASH[b.state] || []);
        ctx.beginPath();
        ctx.moveTo(ox + side * a.rho * sc, oy - a.z * sc);
        ctx.lineTo(ox + side * b.rho * sc, oy - b.z * sc);
        ctx.stroke();
      }
    });
    ctx.setLineDash([]);
    // Marca de vuelta (cada 1 o cada 5 según cantidad)
    var step = an.rounds.length > 20 ? 5 : 1;
    ctx.fillStyle = P.ink;
    an.rounds.forEach(function (r) {
      var x = ox + r.rho * sc, y = oy - r.z * sc;
      ctx.beginPath(); ctx.arc(x, y, opt.thick ? 4 : 3, 0, TAU); ctx.fill();
      if (r.n % step === 0 || r.n === 1) ctx.fillText(String(r.n), x + 6, y - 4);
    });
  }

  function fmtCm(v) { return (Math.round(v * 10) / 10).toString(); }

  /* ---------------- Diagrama de vueltas ---------------- */

  function diagramData(an, model) {
    var rounds = an.rounds.slice(0, 40);
    return rounds.map(function (r, i) {
      if (i === 0) {
        var t = []; for (var j = 0; j < r.stitches; j++) t.push('n');
        return { n: r.n, types: t };
      }
      return { n: r.n, types: model.roundPlan(rounds[i - 1].stitches, r.change).types };
    });
  }

  function drawDiagram(canvas, an, opt, model) {
    var s = setupCanvas(canvas), ctx = s.ctx, W = s.W, H = s.H, P = palette();
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var data = diagramData(an, model);
    var R = Math.min(W, H) / 2 - 16;
    var unit = R / (data.length + 0.5);
    var cx = W / 2, cy = H / 2;
    var sz = Math.max(2.5, Math.min(unit * 0.32, 9)) * (opt.thick ? 1.4 : 1);
    data.forEach(function (d) {
      var rad = d.n * unit;
      ctx.strokeStyle = d.n === opt.selected ? P.sel : P.grid;
      ctx.lineWidth = d.n === opt.selected ? 3 : 1;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, TAU); ctx.stroke();
      var N = d.types.length;
      var arc = TAU * rad / Math.max(N, 1);
      if (arc < 2.2) { // demasiados puntos para dibujarlos uno a uno
        var incs = d.types.filter(function (t) { return t === 'i'; }).length;
        var decs = d.types.filter(function (t) { return t === 'd'; }).length;
        ctx.strokeStyle = incs ? P.inc : decs ? P.dec : P.plain;
        ctx.lineWidth = Math.max(2, unit * 0.5);
        ctx.globalAlpha = 0.5;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, TAU); ctx.stroke();
        ctx.globalAlpha = 1;
        return;
      }
      for (var i = 0; i < N; i++) {
        var th = -Math.PI / 2 + (i + 0.5) / N * TAU;
        var x = cx + rad * Math.cos(th), y = cy + rad * Math.sin(th);
        symbol(ctx, d.types[i], x, y, Math.min(sz, arc * 0.45), th, P);
      }
    });
    ctx.fillStyle = P.ink; ctx.font = '12px system-ui, sans-serif';
    data.forEach(function (d) {
      if (data.length > 20 && d.n % 5 !== 0 && d.n !== 1) return;
      ctx.fillText(String(d.n), cx + 3, cy - d.n * unit + 4);
    });
  }

  function symbol(ctx, t, x, y, s, th, P) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(th + Math.PI / 2);
    if (t === 'i') {
      ctx.fillStyle = P.inc;
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * 0.9, s * 0.7); ctx.lineTo(-s * 0.9, s * 0.7); ctx.closePath(); ctx.fill();
    } else if (t === 'd') {
      ctx.fillStyle = P.dec;
      ctx.beginPath(); ctx.moveTo(0, s); ctx.lineTo(s * 0.9, -s * 0.7); ctx.lineTo(-s * 0.9, -s * 0.7); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = P.plain;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(1.2, s * 0.35), 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  /** SVG del diagrama, con leyenda, para descargar o imprimir. */
  function diagramSVG(an, model, labels) {
    var P = palette();
    var data = diagramData(an, model);
    var size = 800, R = 360, cx = 400, cy = 400;
    var unit = R / (data.length + 0.5);
    var out = [];
    out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + (size + 70) + '" width="' + size + '" height="' + (size + 70) + '" role="img">');
    out.push('<title>' + esc(labels.title) + '</title>');
    out.push('<rect width="100%" height="100%" fill="' + P.bg + '"/>');
    data.forEach(function (d) {
      var rad = d.n * unit, N = d.types.length;
      out.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + rad.toFixed(2) + '" fill="none" stroke="' + P.grid + '" stroke-width="1"/>');
      var arc = TAU * rad / Math.max(N, 1);
      if (arc < 2.2) return;
      var s = Math.max(2, Math.min(unit * 0.32, 9, arc * 0.45));
      for (var i = 0; i < N; i++) {
        var th = -Math.PI / 2 + (i + 0.5) / N * TAU;
        var x = cx + rad * Math.cos(th), y = cy + rad * Math.sin(th);
        var rot = (th + Math.PI / 2) * 180 / Math.PI;
        var g = '<g transform="translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ') rotate(' + rot.toFixed(1) + ')">';
        if (d.types[i] === 'i') g += '<polygon points="0,' + (-s).toFixed(2) + ' ' + (s * 0.9).toFixed(2) + ',' + (s * 0.7).toFixed(2) + ' ' + (-s * 0.9).toFixed(2) + ',' + (s * 0.7).toFixed(2) + '" fill="' + P.inc + '"/>';
        else if (d.types[i] === 'd') g += '<polygon points="0,' + s.toFixed(2) + ' ' + (s * 0.9).toFixed(2) + ',' + (-s * 0.7).toFixed(2) + ' ' + (-s * 0.9).toFixed(2) + ',' + (-s * 0.7).toFixed(2) + '" fill="' + P.dec + '"/>';
        else g += '<circle r="' + Math.max(1.2, s * 0.35).toFixed(2) + '" fill="' + P.plain + '"/>';
        out.push(g + '</g>');
      }
      out.push('<text x="' + (cx + 3) + '" y="' + (cy - rad + 4).toFixed(2) + '" font-family="sans-serif" font-size="12" fill="' + P.ink + '">' + d.n + '</text>');
    });
    var ly = size + 35;
    out.push('<polygon points="40,' + (ly - 8) + ' 48,' + (ly + 6) + ' 32,' + (ly + 6) + '" fill="' + P.inc + '"/>');
    out.push('<text x="56" y="' + (ly + 5) + '" font-family="sans-serif" font-size="16" fill="' + P.ink + '">' + esc(labels.inc) + '</text>');
    out.push('<polygon points="232,' + (ly + 8) + ' 240,' + (ly - 6) + ' 224,' + (ly - 6) + '" fill="' + P.dec + '"/>');
    out.push('<text x="248" y="' + (ly + 5) + '" font-family="sans-serif" font-size="16" fill="' + P.ink + '">' + esc(labels.dec) + '</text>');
    out.push('<circle cx="432" cy="' + ly + '" r="3" fill="' + P.plain + '"/>');
    out.push('<text x="444" y="' + (ly + 5) + '" font-family="sans-serif" font-size="16" fill="' + P.ink + '">' + esc(labels.plain) + '</text>');
    out.push('</svg>');
    return out.join('\n');
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  root.CG = root.CG || {};
  root.CG.render = { draw3D: draw3D, drawProfile: drawProfile, drawDiagram: drawDiagram, diagramSVG: diagramSVG };
})(window);

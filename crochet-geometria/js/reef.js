/*
 * reef.js — Sección Arrecife: diseñador de arrecifes (cada pieza es un
 * proyecto del simulador), el proyecto Crochet Coral Reef con sus
 * exposiciones y una sección sobre arrecifes reales.
 */
(function (root) {
  'use strict';

  var M = root.CG.model, D = root.CG.REEF_DATA, fmt = root.CG.fmt;
  var app = null;
  var $ = function (id) { return document.getElementById(id); };
  var TAU = Math.PI * 2;
  var MAX_PIECES = 24;

  var COLORS = {
    coral: '#c8664a', salmon: '#e3a089', sand: '#d9c6a5', ochre: '#b8892b',
    algae: '#6e8b5b', teal: '#3e8e8a', lavender: '#8e7cb0', bleached: '#eeebe4'
  };

  /* ---------- Tipos de pieza: cada uno construye su patrón con geometría ---------- */
  var TYPES = {
    kelp: {
      defaults: { rounds: 8, every: 3, color: 'algae' }, param: 'every',
      build: function (p, pr) {
        var f = Math.round(M.flatIncreases(p));
        p.start = Math.max(3, f);
        p.rounds = [f];
        var prev = p.start + f;
        for (var i = 2; i < pr.rounds; i++) {
          var k = M.clampChange(prev, Math.max(1, Math.floor(prev / pr.every)));
          p.rounds.push(k); prev += k;
          if (prev >= M.MAX_STITCHES) break;
        }
      }
    },
    trumpet: {
      defaults: { rounds: 14, every: 4, color: 'coral' }, param: 'every',
      build: function (p, pr) { p.start = 6; M.applyRule(p, 'proportional', pr.every, pr.rounds); }
    },
    brain: {
      defaults: { rounds: 7, color: 'ochre' }, flip: true,
      build: function (p, pr) { M.presets.sphere(p, pr.rounds * 2); p.rounds = p.rounds.slice(0, pr.rounds - 1); }
    },
    ball: {
      defaults: { rounds: 12, color: 'lavender' },
      build: function (p, pr) { M.presets.sphere(p, pr.rounds); }
    },
    tube: {
      defaults: { rounds: 12, color: 'salmon' },
      build: function (p, pr) { M.presets.cylinder(p, pr.rounds); }
    },
    horn: {
      defaults: { rounds: 12, color: 'sand' },
      build: function (p, pr) { M.presets.cone(p, pr.rounds); }
    },
    fan: {
      defaults: { rounds: 8, extra: 4, color: 'teal' }, param: 'extra',
      build: function (p, pr) {
        var f = Math.round(M.flatIncreases(p));
        p.start = Math.max(3, f + pr.extra);
        p.rounds = []; for (var i = 1; i < pr.rounds; i++) p.rounds.push(f + pr.extra);
      }
    }
  };
  var TYPE_ORDER = ['kelp', 'trumpet', 'brain', 'ball', 'tube', 'horn', 'fan'];

  /* ---------- Estado ---------- */
  var reef = { name: '', pieces: [] };
  var editing = null; // id de la pieza abierta en el simulador
  var tab = 'design';

  function t(k) { return app.t(k); }
  function save() { app.store.set('cg.reef', reef); }
  function uid() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  function buildPiece(type, params) {
    var p = M.defaultProject();
    TYPES[type].build(p, params);
    p.rounds = M.counts(p).changes;
    return p;
  }

  function newPiece(type) {
    var d = TYPES[type].defaults;
    var params = { rounds: d.rounds, every: d.every || 4, extra: d.extra || 3 };
    var n = reef.pieces.filter(function (x) { return x.type === type; }).length + 1;
    return { id: uid(), type: type, name: t('reef.types.' + type + '.name') + (n > 1 ? ' ' + n : ''), color: d.color, params: params, custom: false, project: buildPiece(type, params) };
  }

  function validPiece(x) {
    if (!x || !TYPES[x.type]) return null;
    var p = app.normalize(x.project);
    if (!p) return null;
    var d = TYPES[x.type].defaults;
    var pr = x.params || {};
    return {
      id: typeof x.id === 'string' ? x.id.slice(0, 40) : uid(), type: x.type,
      name: typeof x.name === 'string' ? x.name.slice(0, 80) : t('reef.types.' + x.type + '.name'),
      color: COLORS[x.color] ? x.color : d.color,
      params: {
        rounds: clampInt(pr.rounds, 3, 30, d.rounds),
        every: clampInt(pr.every, 2, 12, d.every || 4),
        extra: clampInt(pr.extra, 1, 12, d.extra || 3)
      },
      custom: !!x.custom, project: p
    };
  }
  function clampInt(v, a, b, d) { v = Math.round(+v); return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d; }

  function load() {
    var r = app.store.get('cg.reef', null);
    if (r && Array.isArray(r.pieces)) {
      reef.name = typeof r.name === 'string' ? r.name : '';
      reef.pieces = r.pieces.map(validPiece).filter(Boolean).slice(0, MAX_PIECES);
    }
  }

  /* ---------- Dibujo del arrecife ---------- */
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }

  function pieceGeometry(piece) {
    var an = M.analyze(piece.project);
    var h = an.size.h, flip = TYPES[piece.type].flip;
    var yaw = 25 * Math.PI / 180, pitch = 22 * Math.PI / 180;
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    var rings = an.rounds.map(function (rd) {
      var a = 0, m = 0;
      if (rd.ruffle > 1 && rd.rho > 0) {
        var need = rd.rho * Math.sqrt(2 * (rd.ruffle * rd.ruffle - 1));
        a = Math.min(need / 3, 1.5 * h);
        m = Math.min(48, Math.max(3, Math.ceil(need / Math.max(a, 1e-6))));
      }
      var n = Math.max(48, m * 8), pts = [];
      for (var i = 0; i <= n; i++) {
        var th = i / n * TAU;
        var z = rd.z + a * Math.sin(m * th);
        if (flip) z = an.height - z;
        var x = rd.rho * Math.cos(th), y = rd.rho * Math.sin(th);
        var X = x * cy - y * sy, Y = x * sy + y * cy;
        pts.push([X, Y * sp + z * cp, Y * cp - z * sp]); // [x, altura, profundidad]
      }
      return pts;
    });
    // Caja que encierra la proyección (en cm)
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    rings.forEach(function (pts) { pts.forEach(function (q) {
      minX = Math.min(minX, q[0]); maxX = Math.max(maxX, q[0]);
      minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]);
    }); });
    return { an: an, rings: rings, box: { minX: minX, maxX: maxX, minY: minY, maxY: maxY } };
  }

  function drawReef() {
    var c = $('reefCanvas');
    c.style.height = '';
    var ratio = window.devicePixelRatio || 1, rect = c.getBoundingClientRect();
    var W = Math.max(300, Math.round(rect.width)), H = Math.max(260, Math.round(rect.height));
    c.width = W * ratio; c.height = H * ratio;
    var ctx = c.getContext('2d'); ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.fillStyle = cssVar('--fig-bg'); ctx.fillRect(0, 0, W, H);
    var ground = 34;
    ctx.fillStyle = cssVar('--surface-2'); ctx.fillRect(0, H - ground, W, ground);
    ctx.strokeStyle = cssVar('--line'); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, H - ground); ctx.lineTo(W, H - ground); ctx.stroke();
    if (!reef.pieces.length) { $('reefDesc').textContent = t('reef.descEmpty'); return; }

    var geos = reef.pieces.map(pieceGeometry);
    var gap = 1.5, totalW = 0, maxH = 0;
    geos.forEach(function (g) { totalW += (g.box.maxX - g.box.minX) + gap; maxH = Math.max(maxH, g.box.maxY - g.box.minY); });
    totalW += gap;
    var scale = Math.min((W - 20) / totalW, (H - ground - 24) / Math.max(maxH, 1e-6));
    var needH = Math.round(maxH * scale + ground + 28);
    if (needH < H - 10) {
      H = Math.max(220, needH); c.style.height = H + 'px';
      c.width = W * ratio; c.height = H * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.fillStyle = cssVar('--fig-bg'); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = cssVar('--surface-2'); ctx.fillRect(0, H - ground, W, ground);
      ctx.strokeStyle = cssVar('--line'); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, H - ground); ctx.lineTo(W, H - ground); ctx.stroke();
    }
    var x0 = (W - totalW * scale) / 2 + gap * scale;
    var thick = app.state.settings.thick;
    var ink = cssVar('--text');
    geos.forEach(function (g, i) {
      var piece = reef.pieces[i];
      var col = COLORS[piece.color];
      var ox = x0 - g.box.minX * scale;
      var oy = H - ground - 4 + g.box.minY * scale;
      var segs = [];
      g.rings.forEach(function (pts) {
        for (var k = 0; k < pts.length - 1; k++) {
          segs.push({ a: pts[k], b: pts[k + 1], d: (pts[k][2] + pts[k + 1][2]) / 2 });
        }
      });
      // meridianos
      for (var mI = 0; mI < 12; mI++) {
        for (var r = 1; r < g.rings.length; r++) {
          var A = g.rings[r - 1], B = g.rings[r];
          var pa = A[Math.round(mI / 12 * (A.length - 1))], pb = B[Math.round(mI / 12 * (B.length - 1))];
          segs.push({ a: pa, b: pb, d: (pa[2] + pb[2]) / 2, mer: true });
        }
      }
      segs.sort(function (u, v) { return u.d - v.d; });
      segs.forEach(function (s) {
        var back = s.d < 0;
        var ax = ox + s.a[0] * scale, ay = oy - s.a[1] * scale, bx = ox + s.b[0] * scale, by = oy - s.b[1] * scale;
        ctx.globalAlpha = back ? 0.18 : 0.35;
        ctx.strokeStyle = ink; ctx.lineWidth = (thick ? 4 : 2.6) * (s.mer ? 0.6 : 1);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
        ctx.globalAlpha = back ? 0.45 : 1;
        ctx.strokeStyle = col; ctx.lineWidth = (thick ? 2.6 : 1.6) * (s.mer ? 0.6 : 1);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      });
      ctx.globalAlpha = 1;
      // número de la pieza sobre la arena
      var cx = x0 + (g.box.maxX - g.box.minX) * scale / 2;
      ctx.fillStyle = ink; ctx.font = 'bold 14px system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(String(i + 1), cx, H - ground / 2 + 5);
      ctx.textAlign = 'start';
      x0 += (g.box.maxX - g.box.minX + gap) * scale;
    });
    var list = reef.pieces.map(function (p, i) {
      return (i + 1) + '. ' + p.name + ' (' + t('reef.colors.' + p.color).toLowerCase() + ', ' + t('shapeNames.' + geos[i].an.shape) + ')';
    }).join('; ');
    $('reefDesc').textContent = fmt(t('reef.desc'), { n: reef.pieces.length, list: list });
  }

  /* ---------- Lista de piezas ---------- */
  function el(tag, attrs, text) { return app.el(tag, attrs, text); }

  function field(labelText, input) {
    var l = el('label'); l.appendChild(el('span', null, labelText)); l.appendChild(input); return l;
  }

  function changeParam(piece, key, value) {
    if (piece.custom && !window.confirm(t('reef.confirmOverwrite'))) { renderList(); return; }
    piece.params[key] = value;
    piece.project = buildPiece(piece.type, piece.params);
    piece.custom = false;
    save(); renderDesign();
  }

  function renderList() {
    var ol = $('reefList'); ol.textContent = '';
    $('reefEmpty').hidden = reef.pieces.length > 0;
    reef.pieces.forEach(function (piece, i) {
      var an = M.analyze(piece.project);
      var li = el('li', { class: piece.id === editing ? 'sel' : '' });
      var h = el('h3');
      var sw = el('span', { class: 'swatch', 'aria-hidden': 'true' }); sw.style.background = COLORS[piece.color];
      h.appendChild(sw); h.appendChild(document.createTextNode((i + 1) + '. ' + piece.name));
      li.appendChild(h);
      li.appendChild(el('p', { class: 'help' }, t('reef.types.' + piece.type + '.name') + ' · ' + fmt(t('reef.pieceSummary'), { S: an.totalStitches, shape: piece.type === 'brain' ? t('reef.types.brain.name').toLowerCase() : t('shapeNames.' + an.shape) })));
      if (piece.custom) li.appendChild(el('p', { class: 'help' }, t('reef.custom')));

      var row = el('div', { class: 'row' });
      var name = el('input', { type: 'text', maxlength: '80', value: piece.name });
      name.addEventListener('change', function () { piece.name = this.value.trim() || t('reef.types.' + piece.type + '.name'); save(); renderDesign(); });
      row.appendChild(field(t('reef.pieceName'), name));

      var colSel = el('select');
      Object.keys(COLORS).forEach(function (k) {
        var o = el('option', { value: k }, t('reef.colors.' + k)); if (k === piece.color) o.selected = true; colSel.appendChild(o);
      });
      colSel.addEventListener('change', function () { piece.color = this.value; save(); renderDesign(); });
      row.appendChild(field(t('reef.color'), colSel));

      var rounds = el('input', { type: 'number', min: '3', max: '30', value: String(piece.params.rounds), inputmode: 'numeric' });
      rounds.addEventListener('change', function () { changeParam(piece, 'rounds', clampInt(this.value, 3, 30, piece.params.rounds)); });
      row.appendChild(field(t('reef.rounds'), rounds));

      var pk = TYPES[piece.type].param;
      if (pk) {
        var max = pk === 'every' ? 12 : 12, min = pk === 'every' ? 2 : 1;
        var inp = el('input', { type: 'number', min: String(min), max: String(max), value: String(piece.params[pk]), inputmode: 'numeric' });
        inp.addEventListener('change', function () { changeParam(piece, pk, clampInt(this.value, min, max, piece.params[pk])); });
        row.appendChild(field(t('reef.' + pk), inp));
      }
      li.appendChild(row);

      var act = el('div', { class: 'actions' });
      var lbl = ' — ' + piece.name;
      act.appendChild(el('button', { type: 'button', class: 'btn primary', 'aria-label': t('reef.model') + lbl, onclick: function () { modelPiece(piece, i); } }, t('reef.model')));
      act.appendChild(el('button', { type: 'button', class: 'btn', 'aria-label': t('reef.duplicate') + lbl, onclick: function () {
        if (reef.pieces.length >= MAX_PIECES) { app.say(t('reef.msgMaxPieces')); return; }
        var c = JSON.parse(JSON.stringify(piece)); c.id = uid(); c.name = piece.name + ' 2';
        reef.pieces.splice(i + 1, 0, c); save(); renderDesign();
      } }, t('reef.duplicate')));
      if (i > 0) act.appendChild(el('button', { type: 'button', class: 'btn', 'aria-label': t('reef.left') + lbl, onclick: function () { move(i, -1); } }, '←'));
      if (i < reef.pieces.length - 1) act.appendChild(el('button', { type: 'button', class: 'btn', 'aria-label': t('reef.right') + lbl, onclick: function () { move(i, 1); } }, '→'));
      act.appendChild(el('button', { type: 'button', class: 'btn danger', 'aria-label': t('reef.remove') + lbl, onclick: function () {
        if (!window.confirm(fmt(t('reef.confirmRemove'), { name: piece.name }))) return;
        if (editing === piece.id) editing = null;
        reef.pieces.splice(i, 1); save(); renderDesign(); app.renderPieceBanner();
      } }, t('reef.remove')));
      li.appendChild(act);
      ol.appendChild(li);
    });
  }

  function move(i, d) {
    var p = reef.pieces.splice(i, 1)[0];
    reef.pieces.splice(i + d, 0, p); save(); renderDesign();
    var btns = $('reefList').children[i + d];
    if (btns) { var b = btns.querySelector('h3'); if (b) { b.setAttribute('tabindex', '-1'); b.focus(); } }
  }

  function modelPiece(piece) {
    var p = app.normalize(JSON.parse(JSON.stringify(piece.project)));
    p.name = piece.name;
    editing = piece.id;
    app.setProject(p);
    app.showSection('sim');
  }

  function editingInfo() {
    if (!editing) return null;
    for (var i = 0; i < reef.pieces.length; i++) if (reef.pieces[i].id === editing) return { n: i + 1, name: reef.pieces[i].name, piece: reef.pieces[i] };
    return null;
  }

  function renderDesign() {
    $('reefName').value = reef.name;
    $('reefName').placeholder = t('reef.reefDefault');
    var sel = $('reefType'), cur = sel.value || 'kelp';
    sel.textContent = '';
    TYPE_ORDER.forEach(function (k) { sel.appendChild(el('option', { value: k }, t('reef.types.' + k + '.name'))); });
    sel.value = cur;
    $('reefTypeHelp').textContent = t('reef.types.' + sel.value + '.help');
    renderList();
    drawReef();
  }

  /* ---------- Proyecto Crochet Coral Reef ---------- */
  var CITY = {
    en: [['EE. UU.', 'USA'], ['Alemania', 'Germany'], ['Italia', 'Italy'], ['Venecia', 'Venice'], ['Nueva York', 'New York'], ['Abu Dabi (EAU)', 'Abu Dhabi (UAE)'], ['58.ª Bienal de Venecia', '58th Venice Biennale']],
    pt: [['EE. UU.', 'EUA'], ['Alemania', 'Alemanha'], ['Italia', 'Itália'], ['Venecia', 'Veneza'], ['Nueva York', 'Nova York'], ['Abu Dabi (EAU)', 'Abu Dhabi (EAU)'], ['Austria', 'Áustria'], ['58.ª Bienal de Venecia', '58.ª Bienal de Veneza']]
  };
  function loc(s) {
    (CITY[app.state.lang] || []).forEach(function (pair) { s = s.split(pair[0]).join(pair[1]); });
    return s;
  }
  function dateTxt(iso) {
    var d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString({ es: 'es', en: 'en-US', pt: 'pt-BR' }[app.state.lang], { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function addParas(box, list, tag) {
    list.forEach(function (html) { var p = document.createElement(tag || 'p'); p.innerHTML = html; box.appendChild(p); }); // contenido propio
  }
  function link(text, url) {
    var a = el('a', { href: url, target: '_blank', rel: 'noopener' }, text); return a;
  }

  function renderProject() {
    var box = $('reef-project'); box.textContent = '';
    var card = el('div', { class: 'card' });
    card.appendChild(el('h2', null, t('reef.projTitle')));
    addParas(card, t('reef.projParas'));
    box.appendChild(card);

    var ex = el('section', { class: 'card', 'aria-labelledby': 'h-exh' });
    ex.appendChild(el('h2', { id: 'h-exh' }, t('reef.exhTitle')));
    ex.appendChild(el('p', { class: 'help' }, t('reef.exhNote')));
    var ul = el('ul', { class: 'exhibits' });
    var today = new Date().toISOString().slice(0, 10);
    D.EXHIBITS.forEach(function (e) {
      var li = el('li');
      li.appendChild(link(loc(e.venue), e.url));
      var when = e.years ? e.years : dateTxt(e.from) + ' – ' + dateTxt(e.to);
      var extra = e.from && today >= e.from && today <= e.to ? ' · ' + t('reef.now') : '';
      li.appendChild(el('div', { class: 'help' }, loc(e.city) + ' · ' + when + extra));
      ul.appendChild(li);
    });
    ex.appendChild(ul);
    box.appendChild(ex);

    var more = el('section', { class: 'card', 'aria-labelledby': 'h-more' });
    more.appendChild(el('h2', { id: 'h-more' }, t('reef.moreTitle')));
    var ul2 = el('ul');
    t('reef.more').forEach(function (m) { var li = el('li'); li.appendChild(link(m[0], m[1])); ul2.appendChild(li); });
    more.appendChild(ul2);
    box.appendChild(more);
  }

  /* ---------- Arrecifes reales ---------- */
  function mapSVG() {
    var ns = 'http://www.w3.org/2000/svg';
    function n(tag, attrs, txt) {
      var e = document.createElementNS(ns, tag);
      Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
      if (txt !== undefined) e.textContent = txt; return e;
    }
    var svg = n('svg', { viewBox: '0 50 720 260', role: 'img', 'aria-labelledby': 'mapT mapD' });
    svg.appendChild(n('title', { id: 'mapT' }, t('reef.mapTitle')));
    svg.appendChild(n('desc', { id: 'mapD' }, t('reef.mapDesc')));
    svg.appendChild(n('rect', { x: 0, y: 0, width: 720, height: 360, fill: cssVar('--fig-bg') }));
    svg.appendChild(n('rect', { x: 0, y: 120, width: 720, height: 120, fill: cssVar('--primary-soft') }));
    [[120, t('reef.mapN')], [180, t('reef.mapEq')], [240, t('reef.mapS')]].forEach(function (l) {
      svg.appendChild(n('line', { x1: 0, x2: 720, y1: l[0], y2: l[0], stroke: cssVar('--line'), 'stroke-dasharray': l[0] === 180 ? '' : '6 5' }));
      svg.appendChild(n('text', { x: 6, y: l[0] - 5, 'font-size': 14, fill: cssVar('--text') }, l[1]));
    });
    D.REGIONS.forEach(function (r, i) {
      var x = (r.lon + 180) * 2, y = (90 - r.lat) * 2;
      svg.appendChild(n('circle', { cx: x, cy: y, r: 11, fill: cssVar('--accent') }));
      svg.appendChild(n('text', { x: x, y: y + 5, 'font-size': 13, 'font-weight': 700, 'text-anchor': 'middle', fill: cssVar('--bg') }, String(i + 1)));
    });
    return svg;
  }

  function renderReal() {
    var box = $('reef-real'); box.textContent = '';
    var card = el('div', { class: 'card' });
    card.appendChild(el('h2', null, t('reef.realTitle')));
    card.appendChild(el('p', { class: 'help' }, t('reef.realAsOf')));
    t('reef.realSections').forEach(function (s, idx) {
      card.appendChild(el('h3', null, s.h));
      addParas(card, s.p);
      if (idx === 1) {
        var fig = el('figure', { class: 'map' });
        fig.appendChild(mapSVG());
        var cap = el('figcaption', { class: 'help' }, t('reef.mapTitle'));
        fig.appendChild(cap);
        card.appendChild(fig);
        var ol = el('ol');
        D.REGIONS.forEach(function (r) { ol.appendChild(el('li', null, t('reef.regions.' + r.key))); });
        card.appendChild(ol);
      }
    });
    box.appendChild(card);

    var tbl = el('section', { class: 'card', 'aria-labelledby': 'h-facts' });
    tbl.appendChild(el('h2', { id: 'h-facts' }, t('reef.factsTitle')));
    var wrap = el('div', { class: 'table-scroll', tabindex: '0', role: 'region', 'aria-labelledby': 'h-facts' });
    var table = el('table', { class: 'facts' });
    var thead = el('thead'), tr = el('tr');
    t('reef.factsHead').forEach(function (h) { tr.appendChild(el('th', { scope: 'col' }, h)); });
    thead.appendChild(tr); table.appendChild(thead);
    var tb = el('tbody');
    t('reef.facts').forEach(function (f) {
      var row = el('tr');
      row.appendChild(el('th', { scope: 'row' }, f[0]));
      row.appendChild(el('td', null, f[1]));
      var td = el('td'); td.appendChild(link(f[2], D.LINKS[f[3]])); row.appendChild(td);
      tb.appendChild(row);
    });
    table.appendChild(tb); wrap.appendChild(table); tbl.appendChild(wrap);
    box.appendChild(tbl);

    var src = el('section', { class: 'card', 'aria-labelledby': 'h-src' });
    src.appendChild(el('h2', { id: 'h-src' }, t('reef.sourcesTitle')));
    var ul = el('ul', { class: 'src' });
    Object.keys(D.SOURCE_NAMES).forEach(function (k) { var li = el('li'); li.appendChild(link(D.SOURCE_NAMES[k], D.LINKS[k])); ul.appendChild(li); });
    src.appendChild(ul);
    box.appendChild(src);
  }

  /* ---------- Exportación ---------- */
  function slug(s) {
    return (s || 'arrecife').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 _-]+/g, '').trim().replace(/\s+/g, '-').toLowerCase() || 'arrecife';
  }
  function reefText() {
    var name = reef.name || t('reef.reefDefault');
    var total = 0, blocks = [];
    reef.pieces.forEach(function (piece, i) {
      var p = JSON.parse(JSON.stringify(piece.project)); p.name = piece.name;
      var an = M.analyze(p); total += an.totalStitches;
      blocks.push([
        '==============================',
        fmt(t('reef.txtPiece'), { n: i + 1, name: piece.name, type: t('reef.types.' + piece.type + '.name'), color: t('reef.colors.' + piece.color) }).replace(' (' + piece.name + ')', ''),
        t('reef.types.' + piece.type + '.help'),
        '',
        app.patternText(an, app.state.lang, p)
      ].join('\n'));
    });
    return fmt(t('reef.txtHeader'), { name: name, n: reef.pieces.length, T: total }) + '\n\n' + blocks.join('\n\n') + '\n';
  }

  /* ---------- Pestañas y eventos ---------- */
  function render() {
    document.querySelectorAll('[data-reeftab]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-reeftab') === tab));
    });
    ['design', 'project', 'real'].forEach(function (k) { $('reef-' + k).hidden = k !== tab; });
    if (tab === 'design') renderDesign();
    else if (tab === 'project') renderProject();
    else renderReal();
  }

  function init(a) {
    app = a;
    load();
    document.querySelectorAll('[data-reeftab]').forEach(function (b) {
      b.addEventListener('click', function () { tab = b.getAttribute('data-reeftab'); render(); });
    });
    $('reefType').addEventListener('change', function () { $('reefTypeHelp').textContent = t('reef.types.' + this.value + '.help'); });
    $('reefAdd').addEventListener('click', function () {
      if (reef.pieces.length >= MAX_PIECES) { app.say(t('reef.msgMaxPieces')); return; }
      var p = newPiece($('reefType').value);
      reef.pieces.push(p); save(); renderDesign();
      app.say(fmt(t('reef.msgAdded'), { name: p.name }));
    });
    $('reefName').addEventListener('change', function () { reef.name = this.value.trim(); save(); });
    $('reefTxt').addEventListener('click', function () {
      app.download(slug(reef.name || t('reef.reefDefault')) + '-patrones.txt', new Blob([reefText()], { type: 'text/plain;charset=utf-8' }));
    });
    $('reefJson').addEventListener('click', function () {
      app.download(slug(reef.name || t('reef.reefDefault')) + '.json', new Blob([JSON.stringify({ version: 1, kind: 'reef', name: reef.name, pieces: reef.pieces }, null, 2)], { type: 'application/json' }));
    });
    $('reefPng').addEventListener('click', function () {
      $('reefCanvas').toBlob(function (b) { if (b) app.download(slug(reef.name || t('reef.reefDefault')) + '.png', b); }, 'image/png');
    });
    $('reefClear').addEventListener('click', function () {
      if (!reef.pieces.length || !window.confirm(t('reef.confirmClear'))) return;
      reef.pieces = []; editing = null; save(); renderDesign(); app.renderPieceBanner();
    });
    $('reefImport').addEventListener('change', function () {
      var f = this.files && this.files[0], input = this; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        var ok = false;
        try {
          var data = JSON.parse(rd.result);
          if (data && Array.isArray(data.pieces)) {
            var pieces = data.pieces.map(validPiece).filter(Boolean).slice(0, MAX_PIECES);
            if (pieces.length) { reef = { name: typeof data.name === 'string' ? data.name.slice(0, 80) : '', pieces: pieces }; ok = true; }
          }
        } catch (e) { ok = false; }
        input.value = '';
        if (!ok) { app.say(t('reef.msgImportError')); return; }
        editing = null; save(); tab = 'design'; render(); app.say(t('reef.msgImported'));
      };
      rd.readAsText(f);
    });
    // Botones del aviso en el simulador
    $('pieceSave').addEventListener('click', function () {
      var info = editingInfo(); if (!info) return;
      var p = JSON.parse(JSON.stringify(app.state.project));
      info.piece.project = p; info.piece.custom = true;
      if (p.name) info.piece.name = p.name;
      save(); app.say(t('reef.msgPieceSaved')); app.renderPieceBanner();
    });
    $('pieceBack').addEventListener('click', function () { tab = 'design'; app.showSection('reef'); });
    $('pieceStop').addEventListener('click', function () { editing = null; app.renderPieceBanner(); });
    window.addEventListener('resize', function () { if (app.state.section === 'reef' && tab === 'design') drawReef(); });
  }

  root.CG.reef = { init: init, render: render, editingInfo: editingInfo, TYPES: TYPES, COLORS: COLORS };
})(window);

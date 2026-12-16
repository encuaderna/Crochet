/*
 * app.js — Interfaz: idioma, accesibilidad, simulador, lecciones,
 * proyectos guardados y exportación. Sin dependencias.
 */
(function () {
  'use strict';

  var M = CG.model, R = CG.render, I = CG.I18N, LES = CG.LESSONS, fmt = CG.fmt;
  var $ = function (id) { return document.getElementById(id); };
  var LOCALES = { es: 'es', en: 'en-US', pt: 'pt-BR' };
  var HTML_LANG = { es: 'es-419', en: 'en', pt: 'pt-BR' };

  /* ---------- Almacenamiento seguro ---------- */
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
    }
  };

  var DEFAULT_SETTINGS = {
    theme: 'system', text: 100, spacing: 'normal', font: false, contrast: false,
    thick: false, focus: false, essential: false, predictable: false
  };

  var state = {
    lang: store.get('cg.lang', null) || detectLang(),
    settings: Object.assign({}, DEFAULT_SETTINGS, store.get('cg.settings', {})),
    project: normalize(store.get('cg.current', null)) || initialProject(),
    selected: 4,
    view: 'v3d', yaw: 30, pitch: 60,
    section: 'home',
    lesson: 'thread',
    showMore: false
  };

  function detectLang() {
    var l = (navigator.language || 'es').slice(0, 2).toLowerCase();
    return I[l] ? l : 'es';
  }

  function initialProject() {
    var p = M.defaultProject();
    M.presets.disc(p, 8);
    return p;
  }

  /** Valida un proyecto leído de un archivo o del navegador. */
  function normalize(p) {
    if (!p || typeof p !== 'object' || !Array.isArray(p.rounds)) return null;
    var d = M.defaultProject();
    var out = {
      version: 1,
      name: typeof p.name === 'string' ? p.name.slice(0, 80) : '',
      start: Number.isFinite(+p.start) ? Math.max(1, Math.min(48, Math.round(+p.start))) : d.start,
      stitch: M.STITCHES[p.stitch] ? p.stitch : d.stitch,
      yarn: M.YARNS[p.yarn] ? p.yarn : d.yarn,
      fiber: M.FIBERS[p.fiber] ? p.fiber : d.fiber,
      tension: M.TENSIONS[p.tension] ? p.tension : d.tension,
      gauge: p.gauge && +p.gauge.w > 0 && +p.gauge.h > 0 ? { w: +p.gauge.w, h: +p.gauge.h } : null,
      rounds: p.rounds.slice(0, M.MAX_ROUNDS - 1).map(function (x) { return Math.round(+x) || 0; })
    };
    out.rounds = M.counts(out).changes;
    return out;
  }

  /* ---------- Textos ---------- */
  function t(path, lang) {
    var parts = path.split('.');
    var v = I[lang || state.lang];
    for (var i = 0; i < parts.length && v !== undefined; i++) v = v[parts[i]];
    if (v === undefined && (lang || state.lang) !== 'es') return t(path, 'es');
    return v === undefined ? path : v;
  }
  function nf(v, d) {
    if (Math.abs(v) < 0.5 * Math.pow(10, -d)) v = 0;
    return Number(v).toLocaleString(LOCALES[state.lang], { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    if (text !== undefined) e.textContent = text;
    return e;
  }
  var statusTimer = null;
  function say(msg) {
    var s = $('status');
    s.textContent = '';
    window.setTimeout(function () { s.textContent = msg; }, 30);
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(function () { s.textContent = ''; }, 7000);
  }

  function applyI18n() {
    document.documentElement.lang = HTML_LANG[state.lang];
    document.title = t('appTitle');
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      n.textContent = t(n.getAttribute('data-i18n'));
    });
    document.querySelector('nav.tabs').setAttribute('aria-label', t('appTitle'));
    $('legend').setAttribute('aria-label', t('legend'));
    fillList('homeHow', t('homeHow'));
    fillList('homeExtras', t('homeExtras'));
    fillList('focusList', t('ex.focusSteps'));
    ['stitch', 'yarn', 'fiber', 'tension'].forEach(function (id) {
      var group = { stitch: 'stitches', yarn: 'yarns', fiber: 'fibers', tension: 'tensions' }[id];
      Array.prototype.forEach.call($(id).options, function (o) { o.textContent = t(group + '.' + o.value); });
    });
    $('startMinus').setAttribute('aria-label', t('less'));
    $('startPlus').setAttribute('aria-label', t('more'));
    $('lang').value = state.lang;
  }
  function fillList(id, items) {
    var ol = $(id); ol.textContent = '';
    (items || []).forEach(function (s) { ol.appendChild(el('li', null, s)); });
  }

  /* ---------- Ajustes de accesibilidad ---------- */
  var mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applySettings() {
    var s = state.settings, root = document.documentElement;
    var dark = s.theme === 'dark' || (s.theme === 'system' && mql && mql.matches);
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.setAttribute('data-contrast', s.contrast ? 'high' : 'normal');
    root.setAttribute('data-font', s.font ? 'legible' : 'default');
    root.setAttribute('data-spacing', s.spacing);
    root.setAttribute('data-focus', s.focus ? 'on' : 'off');
    root.style.setProperty('--fs', s.text + '%');
    $('theme').value = s.theme;
    $('setText').value = s.text; $('setTextOut').textContent = s.text + '%';
    $('setSpacing').value = s.spacing;
    $('setFont').checked = s.font; $('setContrast').checked = s.contrast; $('setThick').checked = s.thick;
    $('setFocus').checked = s.focus; $('setEssential').checked = s.essential; $('setPredictable').checked = s.predictable;
    $('focusSteps').hidden = !s.focus;
    store.set('cg.settings', s);
  }
  if (mql && mql.addEventListener) mql.addEventListener('change', function () {
    if (state.settings.theme === 'system') { applySettings(); renderFigure(); }
  });

  var PROFILES = {
    tea: { predictable: true, essential: true },
    tdah: { focus: true, essential: true },
    vision: { text: 150, contrast: true, thick: true },
    dyslexia: { font: true, spacing: 'wide', text: 110 }
  };

  /* ---------- Secciones ---------- */
  function showSection(name, focus) {
    state.section = name;
    document.querySelectorAll('.section').forEach(function (s) { s.hidden = s.id !== 'sec-' + name; });
    document.querySelectorAll('nav.tabs button').forEach(function (b) {
      if (b.getAttribute('data-section') === name) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    if (name === 'sim') renderAll();
    if (name === 'learn') renderLessons();
    if (name === 'projects') renderProjects();
    if (name === 'reef' && CG.reef) CG.reef.render();
    renderPieceBanner();
    if (focus !== false) { var h = document.querySelector('#sec-' + name + ' h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } }
    try { history.replaceState(null, '', '#' + name); } catch (e) { /* sin historial */ }
  }

  /* ---------- Simulador ---------- */
  function saveCurrent() { store.set('cg.current', state.project); }

  function setProject(p, keepSelected) {
    state.project = p;
    var before = p.rounds.join(',');
    p.rounds = M.counts(p).changes;
    if (before !== p.rounds.join(',')) say(t('msgCapped'));
    var N = p.rounds.length + 1;
    if (!keepSelected || state.selected > N) state.selected = Math.max(1, Math.ceil(N / 2));
    saveCurrent();
    renderAll();
  }

  function confirmBig() {
    return !state.settings.predictable || window.confirm(t('confirmReplace'));
  }

  function renderControls() {
    var p = state.project;
    $('stitch').value = p.stitch; $('yarn').value = p.yarn; $('fiber').value = p.fiber; $('tension').value = p.tension;
    $('start').value = p.start;
    $('projName').value = p.name || '';
    $('projName').placeholder = t('projectDefault');
    var dis = !!p.gauge;
    ['stitch', 'yarn', 'tension'].forEach(function (id) { $(id).disabled = dis; });
    var size = M.stitchSize(p);
    $('gOut').textContent = p.gauge
      ? t('gaugeActive') + ' ' + fmt(t('gaugeResult'), { w: nf(size.w, 2), h: nf(size.h, 2), r: nf(size.ratio, 2), f: nf(M.flatIncreases(p), 1) })
      : '';
  }

  function renderRounds(an) {
    var list = $('roundsList');
    var active = document.activeElement && document.activeElement.id;
    list.textContent = '';
    an.rounds.forEach(function (r, i) {
      var li = el('li', { class: r.n === state.selected ? 'sel' : '' });
      var head = el('div');
      head.appendChild(el('div', { class: 'rn' }, t('roundShort') + r.n));
      head.appendChild(el('div', { class: 'rs' }, r.stitches + ' · ' + t('states.' + r.state)));
      li.appendChild(head);
      var ctrl = el('div', { class: 'ctrl' });
      if (i === 0) {
        ctrl.appendChild(el('span', null, r.stitches + ' (' + t('ring') + ')'));
      } else {
        var label = t('round') + ' ' + r.n;
        ctrl.appendChild(el('button', { type: 'button', class: 'btn sq', id: 'r' + r.n + '-m', 'aria-label': t('less') + ', ' + label, onclick: function () { bump(i - 1, -1, r.n); } }, '−'));
        ctrl.appendChild(el('output', { 'aria-live': 'off', 'aria-label': t('change') + ', ' + label }, (r.change > 0 ? '+' : '') + r.change));
        ctrl.appendChild(el('button', { type: 'button', class: 'btn sq', id: 'r' + r.n + '-p', 'aria-label': t('more') + ', ' + label, onclick: function () { bump(i - 1, 1, r.n); } }, '+'));
      }
      li.appendChild(ctrl);
      var pick = el('button', {
        type: 'button', class: 'btn pick', id: 'r' + r.n + '-s',
        'aria-label': t('select') + ' ' + r.n, 'aria-pressed': String(r.n === state.selected),
        onclick: function () { state.selected = r.n; renderAll(); }
      }, '?');
      li.appendChild(pick);
      list.appendChild(li);
    });
    if (active && $(active)) $(active).focus();
  }

  function bump(idx, delta, n) {
    var p = state.project;
    p.rounds[idx] = (p.rounds[idx] || 0) + delta;
    state.selected = n;
    setProject(p, true);
  }

  function analysis() { return M.analyze(state.project); }

  function renderFigure(an) {
    an = an || analysis();
    var c = $('fig');
    var opt = { yaw: state.yaw, pitch: state.pitch, thick: state.settings.thick, selected: state.selected };
    if (state.view === 'v3d') R.draw3D(c, an, opt);
    else if (state.view === 'profile') R.drawProfile(c, an, opt);
    else R.drawDiagram(c, an, opt, M);
    document.querySelectorAll('[data-view]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === state.view));
    });
    $('rotControls').hidden = state.view !== 'v3d';
    $('ruffleNote').hidden = state.view === 'diagram';
    var ruffles = an.rounds.filter(function (r) { return r.state === 'ruffle'; }).length;
    var base = fmt(t('desc3d'), {
      shape: t('shapeNames.' + an.shape), N: an.rounds.length, T: an.totalStitches,
      D: nf(an.maxDiameter, 1), H: nf(an.height, 1),
      ruffles: ruffles ? fmt(t('descRuffles'), { k: ruffles }) : t('descNoRuffles')
    });
    var desc = state.view === 'v3d' ? base : (state.view === 'profile' ? t('descProfile') : t('descDiagram')) + ' ' + base;
    $('figDesc').textContent = desc;
    c.setAttribute('aria-label', t('views.' + state.view));
    renderLegend();
  }

  function renderLegend() {
    var lg = $('legend'); lg.textContent = '';
    var ns = 'http://www.w3.org/2000/svg';
    function sw(build, label) {
      var s = el('span');
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 34 14'); svg.setAttribute('aria-hidden', 'true');
      build(svg); s.appendChild(svg); s.appendChild(document.createTextNode(label)); lg.appendChild(s);
    }
    var cs = getComputedStyle(document.documentElement);
    if (state.view === 'diagram') {
      sw(function (svg) { var p = document.createElementNS(ns, 'polygon'); p.setAttribute('points', '17,1 25,13 9,13'); p.setAttribute('fill', cs.getPropertyValue('--st-inc')); svg.appendChild(p); }, t('legendInc'));
      sw(function (svg) { var p = document.createElementNS(ns, 'polygon'); p.setAttribute('points', '17,13 25,1 9,1'); p.setAttribute('fill', cs.getPropertyValue('--st-dec')); svg.appendChild(p); }, t('legendDec'));
      sw(function (svg) { var c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', '17'); c.setAttribute('cy', '7'); c.setAttribute('r', '3'); c.setAttribute('fill', cs.getPropertyValue('--muted')); svg.appendChild(c); }, t('legendPlain'));
      return;
    }
    var dash = { flat: '', rising: '', wall: '', closing: '8 4', ruffle: '3 3', pucker: '1 4' };
    ['flat', 'rising', 'wall', 'closing', 'ruffle', 'pucker'].forEach(function (st) {
      sw(function (svg) {
        var l = document.createElementNS(ns, 'line');
        l.setAttribute('x1', '1'); l.setAttribute('x2', '33'); l.setAttribute('y1', '7'); l.setAttribute('y2', '7');
        l.setAttribute('stroke', cs.getPropertyValue('--st-' + st)); l.setAttribute('stroke-width', state.settings.thick ? '4' : '3');
        if (dash[st]) l.setAttribute('stroke-dasharray', dash[st]);
        svg.appendChild(l);
      }, t('states.' + st));
    });
  }

  function renderExplain(an) {
    var p = state.project, box = $('explain');
    box.textContent = '';
    var r = an.rounds[Math.min(state.selected, an.rounds.length) - 1];
    var flat = an.flatInc;
    var tau = an.tau;
    var exPct = Math.round(Math.abs(r.excess) * 100);
    var exTxt = exPct === 0 ? t('ex.same') : fmt(t(r.excess > 0 ? 'ex.more' : 'ex.less'), { v: exPct });
    var curv = fmt(t('ex.curv.' + r.curvature), {
      K: r.K === null ? '—' : nf(r.K, 3),
      R: r.K > 0 ? nf(1 / Math.sqrt(r.K), 1) : '—'
    });

    var paras = [];
    paras.push({ cls: 'key', text: t('ex.shape.' + an.shape) });
    paras.push({ text: fmt(t('ex.roundHead'), { n: r.n, S: r.stitches, r: nf(r.radius, 1), flat: nf(r.flatLength, 1), len: nf(r.length, 1), ex: exTxt }) + ' ' + t('ex.state.' + r.state) + ' ' + curv });

    var more = [];
    var stitchName = t('stitches.' + p.stitch).toLowerCase();
    more.push(fmt(t('ex.material'), { stitch: stitchName, ratio: nf(an.size.ratio, 2), flat: nf(flat, 1) }));
    more.push(fmt(t('ex.tol'), { fiber: t('fibers.' + p.fiber).toLowerCase(), tension: t('tensions.' + p.tension).toLowerCase(), tau: Math.round(tau * 100) }));
    var apexKey = p.start < flat * (1 - tau) - 0.5 ? 'ex.apexCone' : p.start > flat * (1 + tau) + 0.5 ? 'ex.apexRuffle' : 'ex.apexFlat';
    more.push(fmt(t(apexKey), { start: p.start, flat: nf(flat, 1) }));

    paras.forEach(function (x) { box.appendChild(el('p', x.cls ? { class: x.cls } : null, x.text)); });
    var essential = state.settings.essential && !state.showMore;
    if (!essential) {
      more.forEach(function (s) { box.appendChild(el('p', null, s)); });
      box.appendChild(el('h3', null, t('ex.tryTitle')));
      box.appendChild(el('p', null, t('ex.try.' + an.shape)));
    }
    if (state.settings.essential) {
      box.appendChild(el('button', {
        type: 'button', class: 'btn', 'aria-expanded': String(!essential),
        onclick: function () { state.showMore = !state.showMore; renderExplain(analysis()); }
      }, essential ? t('readMore') : t('readLess')));
    }
  }

  function renderTable(an) {
    var th = t('th');
    var thead = $('roundsTable').querySelector('thead'), tbody = $('roundsTable').querySelector('tbody');
    thead.textContent = ''; tbody.textContent = '';
    var tr = el('tr');
    ['n', 'S', 'ch', 'L', 'flat', 'ex', 'K', 'st'].forEach(function (k) { tr.appendChild(el('th', { scope: 'col' }, th[k])); });
    thead.appendChild(tr);
    an.rounds.forEach(function (r) {
      var row = el('tr', { class: r.n === state.selected ? 'sel' : '' });
      row.appendChild(el('th', { scope: 'row' }, String(r.n)));
      row.appendChild(el('td', null, String(r.stitches)));
      row.appendChild(el('td', null, r.n === 1 ? '—' : (r.change > 0 ? '+' : '') + r.change));
      row.appendChild(el('td', null, nf(r.length, 1)));
      row.appendChild(el('td', null, nf(r.flatLength, 1)));
      row.appendChild(el('td', null, (r.excess > 0 ? '+' : '') + nf(r.excess * 100, 0) + '%'));
      row.appendChild(el('td', null, r.K === null ? '—' : nf(r.K, 3)));
      row.appendChild(el('td', { class: 'st' }, t('states.' + r.state)));
      tbody.appendChild(row);
    });
  }

  /* ---------- Patrón en texto ---------- */
  function patternText(an, lang, proj) {
    lang = lang || state.lang;
    var P = t('pat', lang), p = proj || state.project;
    var s = P.abbr[p.stitch];
    var size = M.stitchSize(p);
    var lines = [];
    lines.push((p.name || t('projectDefault', lang)));
    lines.push(P.header);
    lines.push('');
    lines.push(fmt(P.materials, {
      stitch: t('stitches.' + p.stitch, lang), yarn: t('yarns.' + p.yarn, lang).toLowerCase(),
      fiber: t('fibers.' + p.fiber, lang).toLowerCase(), tension: t('tensions.' + p.tension, lang).toLowerCase()
    }));
    lines.push(fmt(P.gauge, { w: nf(size.w, 2), h: nf(size.h, 2) }));
    lines.push(fmt(P.abbrev, { s: s, sName: t('stitches.' + p.stitch, lang).replace(/\s*\(.*\)$/, '').toLowerCase() }));
    lines.push('');
    an.rounds.forEach(function (r, i) {
      if (i === 0) { lines.push(fmt(P.r1, { n: r.stitches, s: s })); return; }
      var prev = an.rounds[i - 1].stitches;
      var plan = M.roundPlan(prev, r.change);
      var rest = plan.rest ? fmt(P.rest, { r: plan.rest, s: s }) : '';
      var v = { n: r.n, S: r.stitches, s: s, k: plan.k, p: plan.plain, rest: rest };
      if (plan.kind === 'plain') lines.push(fmt(P.plain, v));
      else if (plan.kind === 'incAll') lines.push(fmt(P.incAll, v));
      else if (plan.kind === 'inc') lines.push(fmt(plan.plain > 0 ? P.incGroup : P.incOnly, v));
      else lines.push(fmt(plan.plain > 0 ? P.decGroup : P.decOnly, v));
    });
    var last = an.rounds[an.rounds.length - 1];
    if (an.shape === 'sphere' || last.state === 'closing') { lines.push(''); lines.push(P.close); }
    lines.push('');
    lines.push(t('ex.shape.' + an.shape, lang));
    return lines.join('\n');
  }

  function renderAll() {
    var an = analysis();
    if (state.selected > an.rounds.length) state.selected = an.rounds.length;
    renderControls();
    renderRounds(an);
    renderFigure(an);
    renderExplain(an);
    renderTable(an);
    $('pattern').textContent = patternText(an);
  }

  /** Aviso en el simulador cuando se modela una pieza del arrecife. */
  function renderPieceBanner() {
    var b = $('pieceBanner'); if (!b) return;
    var info = CG.reef && CG.reef.editingInfo();
    b.hidden = !info;
    if (!info) return;
    $('pieceBannerText').textContent = fmt(t('reef.editing'), { n: info.n, name: info.name });
  }

  /* ---------- Descargas ---------- */
  function slug() {
    var n = (state.project.name || t('projectDefault')).normalize('NFD').replace(/[̀-ͯ]/g, '');
    return n.replace(/[^A-Za-z0-9 _-]+/g, '').trim().replace(/\s+/g, '-').toLowerCase() || 'crochet';
  }
  function download(name, blob) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  /* ---------- Proyectos guardados ---------- */
  function getProjects() { return store.get('cg.projects', []); }
  function saveProject() {
    var p = state.project;
    p.name = ($('projName').value || '').trim() || t('projectDefault');
    var list = getProjects().filter(function (x) { return x.name !== p.name; });
    list.unshift({ name: p.name, saved: new Date().toISOString(), project: JSON.parse(JSON.stringify(p)) });
    if (store.set('cg.projects', list)) say(t('msgSaved')); else say(t('msgNoStorage'));
    saveCurrent();
  }
  function renderProjects() {
    var ul = $('projList'); ul.textContent = '';
    var list = getProjects();
    if (!list.length) { ul.appendChild(el('li', { class: 'card' }, t('projectsEmpty'))); return; }
    list.forEach(function (item) {
      var li = el('li', { class: 'card' });
      var an = M.analyze(normalize(item.project) || M.defaultProject());
      var info = el('div');
      info.appendChild(el('strong', null, item.name));
      info.appendChild(el('div', { class: 'help' }, t('shapeNames.' + an.shape) + ' · ' + an.rounds.length + ' ' + t('roundsTitle').toLowerCase() + ' · ' + new Date(item.saved).toLocaleDateString(LOCALES[state.lang])));
      li.appendChild(info);
      var act = el('div', { class: 'actions' });
      act.appendChild(el('button', { type: 'button', class: 'btn primary', 'aria-label': t('open') + ' ' + item.name, onclick: function () {
        var p = normalize(item.project); if (!p) return;
        setProject(p); say(t('msgLoaded')); showSection('sim');
      } }, t('open')));
      act.appendChild(el('button', { type: 'button', class: 'btn danger', 'aria-label': t('del') + ' ' + item.name, onclick: function () {
        if (!window.confirm(fmt(t('confirmDelete'), { name: item.name }))) return;
        store.set('cg.projects', getProjects().filter(function (x) { return x.name !== item.name; }));
        renderProjects(); say(t('msgDeleted'));
      } }, t('del')));
      li.appendChild(act);
      ul.appendChild(li);
    });
  }

  /* ---------- Lecciones ---------- */
  function renderLessons() {
    var lessons = LES[state.lang] || LES.es;
    var nav = $('lessonNav'); nav.textContent = '';
    lessons.forEach(function (l) {
      var li = el('li');
      var b = el('button', { type: 'button', class: 'btn', onclick: function () { state.lesson = l.id; state.showMore = false; renderLessons(); $('lessonView').focus(); } }, l.title);
      if (l.id === state.lesson) b.setAttribute('aria-current', 'true'), b.setAttribute('aria-pressed', 'true');
      li.appendChild(b); nav.appendChild(li);
    });
    var l = lessons.filter(function (x) { return x.id === state.lesson; })[0] || lessons[0];
    var v = $('lessonView'); v.textContent = '';
    v.appendChild(el('h2', null, l.title));
    v.appendChild(el('p', { class: 'key' }, l.key));
    var essential = state.settings.essential && !state.showMore;
    if (!essential) l.body.forEach(function (html) {
      var pEl = document.createElement('p'); pEl.innerHTML = html; v.appendChild(pEl); // contenido propio, no del usuario
    });
    var act = el('div', { class: 'actions' });
    if (state.settings.essential) act.appendChild(el('button', { type: 'button', class: 'btn', 'aria-expanded': String(!essential), onclick: function () { state.showMore = !state.showMore; renderLessons(); } }, essential ? t('readMore') : t('readLess')));
    if (l.preset) act.appendChild(el('button', { type: 'button', class: 'btn primary', onclick: function () {
      if (!confirmBig()) return;
      var p = state.project; var N = l.preset === 'sphere' ? 14 : 10;
      M.presets[l.preset](p, N); $('nRounds').value = N;
      setProject(p); showSection('sim');
    } }, t('lessonOpenSim')));
    v.appendChild(act);
  }

  /* ---------- Eventos ---------- */
  function bind() {
    document.querySelectorAll('nav.tabs button').forEach(function (b) {
      b.addEventListener('click', function () { showSection(b.getAttribute('data-section')); });
    });
    document.querySelectorAll('[data-goto]').forEach(function (b) {
      b.addEventListener('click', function () { showSection(b.getAttribute('data-goto')); });
    });
    $('lang').addEventListener('change', function () {
      state.lang = this.value; store.set('cg.lang', state.lang);
      applyI18n(); showSection(state.section, false);
    });
    $('theme').addEventListener('change', function () { state.settings.theme = this.value; applySettings(); renderFigure(); });

    ['stitch', 'yarn', 'fiber', 'tension'].forEach(function (id) {
      $(id).addEventListener('change', function () { state.project[id] = this.value; setProject(state.project, true); });
    });
    function setStart(v) {
      state.project.start = Math.max(1, Math.min(48, Math.round(v) || 1));
      setProject(state.project, true);
    }
    $('start').addEventListener('change', function () { setStart(+this.value); });
    $('startMinus').addEventListener('click', function () { setStart(state.project.start - 1); });
    $('startPlus').addEventListener('click', function () { setStart(state.project.start + 1); });

    $('gApply').addEventListener('click', function () {
      var sts = parseFloat(String($('gSts').value).replace(',', '.')), rows = parseFloat(String($('gRows').value).replace(',', '.'));
      if (!(sts > 0 && rows > 0)) { $('gOut').textContent = t('gaugeInvalid'); return; }
      state.project.gauge = { w: 10 / sts, h: 10 / rows };
      setProject(state.project, true);
    });
    $('gClear').addEventListener('click', function () { state.project.gauge = null; setProject(state.project, true); });

    document.querySelectorAll('[data-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!confirmBig()) return;
        var N = Math.max(3, Math.min(M.MAX_ROUNDS, Math.round(+$('nRounds').value) || 12));
        M.presets[b.getAttribute('data-preset')](state.project, N);
        setProject(state.project);
        say(t('presets.' + b.getAttribute('data-preset')));
      });
    });
    $('ruleApply').addEventListener('click', function () {
      if (!confirmBig()) return;
      var rule = document.querySelector('input[name="rule"]:checked').value;
      var N = Math.max(3, Math.min(M.MAX_ROUNDS, Math.round(+$('nRounds').value) || 12));
      M.applyRule(state.project, rule, Math.round(+$('ruleVal').value) || 0, N);
      setProject(state.project);
      if (state.project.rounds.length < N - 1) say(t('msgMax'));
    });
    $('addRound').addEventListener('click', function () {
      var p = state.project;
      if (p.rounds.length >= M.MAX_ROUNDS - 1) { say(t('msgMax')); return; }
      p.rounds.push(p.rounds.length ? p.rounds[p.rounds.length - 1] : Math.round(M.flatIncreases(p)));
      state.selected = p.rounds.length + 1;
      setProject(p, true);
    });
    $('removeRound').addEventListener('click', function () {
      var p = state.project;
      if (!p.rounds.length) return;
      p.rounds.pop(); setProject(p, true);
    });

    document.querySelectorAll('[data-view]').forEach(function (b) {
      b.addEventListener('click', function () { state.view = b.getAttribute('data-view'); renderFigure(); });
    });
    $('rotH').addEventListener('input', function () { state.yaw = +this.value; renderFigure(); });
    $('rotV').addEventListener('input', function () { state.pitch = +this.value; renderFigure(); });
    $('resetView').addEventListener('click', function () { state.yaw = 30; state.pitch = 60; $('rotH').value = 30; $('rotV').value = 60; renderFigure(); });

    $('projName').addEventListener('change', function () { state.project.name = this.value.trim(); saveCurrent(); $('pattern').textContent = patternText(analysis()); });
    $('saveBtn').addEventListener('click', saveProject);
    $('expTxt').addEventListener('click', function () {
      download(slug() + '.txt', new Blob([patternText(analysis())], { type: 'text/plain;charset=utf-8' }));
    });
    $('expJson').addEventListener('click', function () {
      state.project.name = ($('projName').value || '').trim() || t('projectDefault');
      download(slug() + '.json', new Blob([JSON.stringify(state.project, null, 2)], { type: 'application/json' }));
    });
    $('expPng').addEventListener('click', function () {
      $('fig').toBlob(function (b) { if (b) download(slug() + '-' + state.view + '.png', b); }, 'image/png');
    });
    $('expSvg').addEventListener('click', function () {
      var svg = R.diagramSVG(analysis(), M, { title: state.project.name || t('projectDefault'), inc: t('legendInc'), dec: t('legendDec'), plain: t('legendPlain') });
      download(slug() + '-diagrama.svg', new Blob([svg], { type: 'image/svg+xml' }));
    });
    $('printBtn').addEventListener('click', function () {
      $('patternWrap').open = true; $('tableWrap').open = true; window.print();
    });

    $('importFile').addEventListener('change', function () {
      var f = this.files && this.files[0]; if (!f) return;
      var input = this;
      var rd = new FileReader();
      rd.onload = function () {
        var p = null;
        try { p = normalize(JSON.parse(rd.result)); } catch (e) { p = null; }
        input.value = '';
        if (!p) { say(t('msgImportError')); return; }
        setProject(p); say(t('msgLoaded')); showSection('sim');
      };
      rd.onerror = function () { say(t('msgImportError')); };
      rd.readAsText(f);
    });

    document.querySelectorAll('[data-profile]').forEach(function (b) {
      b.addEventListener('click', function () {
        var name = b.getAttribute('data-profile');
        Object.assign(state.settings, PROFILES[name]);
        applySettings(); say(t('profiles.' + name + '.name') + ' ✓');
      });
    });
    $('setText').addEventListener('input', function () { state.settings.text = +this.value; applySettings(); });
    $('setSpacing').addEventListener('change', function () { state.settings.spacing = this.value; applySettings(); });
    [['setFont', 'font'], ['setContrast', 'contrast'], ['setThick', 'thick'], ['setFocus', 'focus'], ['setEssential', 'essential'], ['setPredictable', 'predictable']].forEach(function (pair) {
      $(pair[0]).addEventListener('change', function () { state.settings[pair[1]] = this.checked; state.showMore = false; applySettings(); });
    });
    $('resetSettings').addEventListener('click', function () {
      state.settings = Object.assign({}, DEFAULT_SETTINGS); applySettings();
    });

    var rz = null;
    window.addEventListener('resize', function () {
      if (rz) clearTimeout(rz);
      rz = setTimeout(function () { if (state.section === 'sim') renderFigure(); }, 150);
    });
  }

  /* ---------- Inicio ---------- */
  applySettings();
  applyI18n();
  bind();
  var hash = (location.hash || '').replace('#', '');
  CG.app = {
    t: t, nf: nf, el: el, say: say, store: store, download: download, state: state,
    patternText: patternText, setProject: setProject, showSection: showSection,
    confirmBig: confirmBig, normalize: normalize, renderPieceBanner: renderPieceBanner
  };
  if (CG.reef) CG.reef.init(CG.app);
  showSection(['home', 'sim', 'reef', 'learn', 'projects', 'access'].indexOf(hash) >= 0 ? hash : 'home', false);
})();

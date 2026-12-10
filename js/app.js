/* DevLab – aplicação: menus, trilha, digitação, desafios, projetos */
(function () {
  var $ = function (r, s) { return r.querySelector(s); }, $$ = function (r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var esc = DL.esc;
  var ORDER = ['python', 'javascript', 'php', 'laravel', 'react', 'sql', 'linux', 'docker', 'apresentacao'];
  function L() { return DL.langs[DL.store.get('lang', 'python')] || DL.langs.python; }
  function lessons(lang) { var out = []; lang.modules.forEach(function (m, mi) { m.lessons.forEach(function (l) { l.mod = m.title; l.mi = mi; out.push(l); }); }); return out; }
  function prog(lang) { return DL.store.get('prog.' + lang.id, {}); }
  function setProg(lang, p) { DL.store.set('prog.' + lang.id, p); }
  function lstate(lang, l) {
    var p = prog(lang)[l.id] || {}, n = (l.ex || []).length, s = Object.keys(p.ex || {}).length;
    return { done: n ? s >= n : !!p.typed, part: s > 0 || p.typed, solved: s, total: n, typed: !!p.typed };
  }
  function langPct(lang) { var ls = lessons(lang), d = ls.filter(function (l) { return lstate(lang, l).done; }).length; return { d: d, t: ls.length, p: ls.length ? Math.round(d / ls.length * 100) : 0 }; }

  var MENU = [
    { id: 'home', t: 'Início' },
    { t: 'Aprender', items: [{ id: 'trilha', t: 'Guia de aprendizado', d: 'Módulos e lições da linguagem escolhida' }, { id: 'digitar', t: 'Digitação de código', d: 'Treine com o contorno do código' }, { id: 'desafios', t: 'Desafios de lógica', d: 'Saída, lacunas, ordenar e escrever código' }] },
    { id: 'projetos', t: 'Projetos' },
    { t: 'Referência', items: [{ id: 'docs', t: 'Documentação', d: 'Cada comando explicado, com sintaxe e exemplo' }, { id: 'cola', t: 'Cola de sintaxe', d: 'Python × JavaScript × PHP lado a lado' }, { id: 'metodo', t: 'Como estudar', d: 'Método para aprender a programar' }] }
  ];
  var PAGES = []; MENU.forEach(function (m) { if (m.id) PAGES.push({ id: m.id, t: m.t, g: '' }); (m.items || []).forEach(function (i) { PAGES.push({ id: i.id, t: i.t, g: m.t }); }); });

  DL.closeDd = function () { $$(document, '.mi.open, .ddmenu.open').forEach(function (x) { x.classList.remove('open'); }); };
  DL.ddmenus = function (root) { $$(root, '.ddmenu > button').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); var m = b.parentNode, o = m.classList.contains('open'); DL.closeDd(); if (!o) m.classList.add('open'); }; }); };
  document.addEventListener('click', function (e) { if (!e.target.closest('.mi, .ddmenu')) DL.closeDd(); });
  DL.tabify = function (el, key, def) {
    var parts = $$(el, '[data-tab]'); if (!parts.length) return;
    var defs = [], seen = {};
    parts.forEach(function (p) { var t = p.dataset.tab.split('|'); p._tab = t[0]; if (!seen[t[0]]) { seen[t[0]] = 1; p.style.marginTop = '0'; } if (t[1] && !defs.some(function (d) { return d[0] === t[0]; })) defs.push([t[0], t[1]]); });
    var bar = document.createElement('div'); bar.className = 'subtabs';
    bar.innerHTML = defs.map(function (d) { return '<button data-t="' + d[0] + '">' + d[1] + '</button>'; }).join('');
    parts[0].parentNode.insertBefore(bar, parts[0]);
    function show(id) { parts.forEach(function (p) { p.classList.toggle('hide', p._tab !== id); }); $$(bar, 'button').forEach(function (b) { b.classList.toggle('on', b.dataset.t === id); }); if (key) DL.store.set('tab.' + key, id); }
    $$(bar, 'button').forEach(function (b) { b.onclick = function () { show(b.dataset.t); }; });
    var last = def || (key && DL.store.get('tab.' + key, defs[0][0]));
    show(defs.some(function (d) { return d[0] === last; }) ? last : defs[0][0]);
    return show;
  };

  /* ---------------- seletor de linguagem ---------------- */
  function langMenu() {
    var cur = L(), host = $(document, '#langsel');
    host.innerHTML = '<div class="ddmenu r langsel"><button class="devbtn" title="Escolher linguagem"><i style="background:' + cur.color + '"></i>' + cur.name + '</button><div class="dd langs"><div class="gl">Escolha o que estudar</div>' +
      ORDER.map(function (id) { var x = DL.langs[id], p = langPct(x); return '<a data-l="' + id + '" class="' + (id === cur.id ? 'on' : '') + '"><i style="background:' + x.color + '"></i><span>' + x.name + ' <small>' + x.tag + ' · ' + p.p + '%</small></span></a>'; }).join('') + '</div></div>';
    DL.ddmenus(host);
    $$(host, 'a[data-l]').forEach(function (a) { a.onclick = function () { setLang(a.dataset.l); }; });
  }
  function setLang(id) { DL.store.set('lang', id); DL.closeDd(); langMenu(); var h = location.hash.split('?')[0]; if (h.indexOf('trilha') > -1) location.hash = '#/trilha'; else route(); }
  DL.setLang = setLang;

  /* ---------------- Início ---------------- */
  function home(el) {
    var cur = L();
    el.innerHTML = '<div class="card" style="padding:26px 28px;margin-bottom:18px"><div class="mono" style="color:var(--ok);font-size:12px;letter-spacing:.12em">LABORATÓRIO DE PROGRAMAÇÃO</div><h1 style="font-size:30px;margin-top:6px">Aprenda a programar escrevendo código de verdade.</h1><p class="lead">Escolha uma linguagem e siga o ciclo: <b>entenda</b> o conceito, <b>digite</b> o código por cima do contorno, <b>resolva</b> desafios de lógica e <b>construa</b> projetos que crescem de nível.</p>' +
      '<div class="row" style="margin-top:14px"><button class="btn pri" data-go="trilha">Continuar em ' + cur.name + '</button><button class="btn" data-go="digitar">Treinar digitação</button><button class="btn" data-go="projetos">Ver projetos</button></div></div>' +
      '<h2 style="margin:6px 0 12px">Escolha a linguagem</h2><div class="grid g3">' + ORDER.map(function (id) {
        var x = DL.langs[id], p = langPct(x);
        return '<div class="card langcard ' + (id === cur.id ? 'on' : '') + '" data-l="' + id + '"><div class="lc" style="background:' + x.color + '">' + x.short + '</div><h3>' + x.name + ' <span class="pill" style="margin-left:6px">' + x.tag + '</span></h3><p class="muted" style="font-size:13px;min-height:58px">' + x.desc + '</p><div class="row"><div class="progress sp"><i style="width:' + p.p + '%"></i></div><span class="mono muted" style="font-size:12px">' + p.d + '/' + p.t + '</span></div></div>';
      }).join('') + '</div>' +
      '<div class="card" style="margin-top:18px"><h3>Trilhas sugeridas para o time</h3><div class="grid g3" style="margin-top:10px">' +
      '<div><b>Back-end PHP</b><p class="muted" style="font-size:13px">Lógica → <a data-l2="php">PHP</a> → <a data-l2="sql">SQL</a> → <a data-l2="laravel">Laravel</a> → projetos nível 3+</p></div>' +
      '<div><b>Front-end web</b><p class="muted" style="font-size:13px">Lógica → <a data-l2="javascript">JavaScript</a> → <a data-l2="react">React</a> → consumir a API Laravel</p></div>' +
      '<div><b>Automação e scripts</b><p class="muted" style="font-size:13px"><a data-l2="python">Python</a> → arquivos e APIs → projeto "Monitor de hosts"</p></div>' +
      '<div><b>Infra e deploy</b><p class="muted" style="font-size:13px"><a data-l2="linux">Linux</a> → <a data-l2="docker">Docker</a> → projeto "Containerizar e publicar"</p></div>' +
      '<div><b>Comunicação</b><p class="muted" style="font-size:13px"><a data-l2="apresentacao">Apresentação</a> → projeto "Apresentar seu projeto"</p></div>' +
      '<div><b>Consulta rápida</b><p class="muted" style="font-size:13px"><a href="#/docs">Documentação</a> com cada comando explicado e <a href="#/cola">cola de sintaxe</a></p></div></div></div>';
    $$(el, '[data-go]').forEach(function (b) { b.onclick = function () { location.hash = '#/' + b.dataset.go; }; });
    $$(el, '.langcard').forEach(function (c) { c.onclick = function () { setLang(c.dataset.l); location.hash = '#/trilha'; }; });
    $$(el, '[data-l2]').forEach(function (a) { a.style.cursor = 'pointer'; a.onclick = function () { setLang(a.dataset.l2); location.hash = '#/trilha'; }; });
  }

  /* ---------------- Guia de aprendizado ---------------- */
  function trilha(el, P) {
    var lang = L();
    if (P.l) return lesson(el, lang, P.l);
    var pc = langPct(lang);
    el.innerHTML = '<h1>Guia de aprendizado · ' + lang.name + '</h1><p class="lead">' + lang.intro + '</p>' +
      '<div class="row" style="margin:12px 0 22px"><div class="progress" style="width:260px"><i style="width:' + pc.p + '%"></i></div><span class="mono muted">' + pc.d + '/' + pc.t + ' lições concluídas</span></div>' +
      '<div class="road">' + lang.modules.map(function (m, mi) {
        var all = m.lessons.every(function (l) { return lstate(lang, l).done; });
        return '<div class="mod ' + (all ? 'done' : '') + '"><div class="num">' + (all ? '✓' : String(mi + 1).padStart(2, '0')) + '</div><div class="card"><h3 style="margin:0">' + m.title + '</h3><div class="muted" style="font-size:13px">' + (m.desc || '') + '</div><div class="ls">' +
          m.lessons.map(function (l) { var s = lstate(lang, l); return '<a data-l="' + l.id + '" class="' + (s.done ? 'done' : '') + '">' + (s.done ? '✓ ' : '') + l.title + '</a>'; }).join('') + '</div></div></div>';
      }).join('') + '</div>';
    $$(el, '[data-l]').forEach(function (a) { a.onclick = function () { location.hash = '#/trilha?l=' + a.dataset.l; }; });
  }

  var typer = null;
  function lesson(el, lang, id) {
    var all = lessons(lang), idx = all.map(function (l) { return l.id; }).indexOf(id);
    if (idx < 0) { location.hash = '#/trilha'; return; }
    var l = all[idx], st = lstate(lang, l);
    var nav = '<div class="lnav"><a data-back style="color:var(--muted)">← Mapa da trilha</a>' + lang.modules.map(function (m) {
      return '<div class="mh">' + m.title + '</div>' + m.lessons.map(function (x) { var s = lstate(lang, x); return '<a data-l="' + x.id + '" class="' + (x.id === id ? 'on ' : '') + (s.done ? 'done' : s.part ? 'part' : '') + '"><span class="st">' + (s.done ? '✓' : '') + '</span>' + x.title + '</a>'; }).join('');
    }).join('') + '</div>';
    el.innerHTML = '<div class="lwrap">' + nav + '<div><div class="crumb">' + lang.name + ' › ' + l.mod + '</div><h1>' + l.title + '</h1>' +
      '<div data-tab="teoria|1 · Entender" class="prose">' + l.text + (l.code ? '<h3 style="margin-top:16px">Exemplo</h3>' + DL.codeBlock(l.code, lang.hl) : '') + (l.after || '') + '<div class="row" style="margin-top:14px"><button class="btn pri" data-goto="digitar">Agora digite este código ▶</button></div></div>' +
      '<div data-tab="digitar|2 · Digitar"><p class="muted">Digite por cima do contorno. A indentação no começo da linha é pulada automaticamente. Erros não avançam o cursor: o objetivo é precisão.</p><div class="tstats" id="ts"></div><div id="ty"></div><div class="row" style="margin-top:10px"><button class="btn sm" id="tyr">Recomeçar</button><span id="tydone"></span></div></div>' +
      '<div data-tab="ex|3 · Praticar (' + (l.ex || []).length + ')"><div id="exs"></div></div>' +
      '<div class="row" style="margin-top:18px;border-top:1px solid var(--line);padding-top:14px">' + (idx > 0 ? '<button class="btn" data-l="' + all[idx - 1].id + '">◀ ' + all[idx - 1].title + '</button>' : '') + '<span class="sp"></span>' + (idx < all.length - 1 ? '<button class="btn pri" data-l="' + all[idx + 1].id + '">' + all[idx + 1].title + ' ▶</button>' : '<button class="btn pri" data-go="projetos">Ir para os projetos ▶</button>') + '</div></div></div>';
    $$(el, '[data-l]').forEach(function (a) { a.onclick = function () { location.hash = '#/trilha?l=' + a.dataset.l; }; });
    $(el, '[data-back]').onclick = function () { location.hash = '#/trilha'; };
    var go = $(el, '[data-go]'); if (go) go.onclick = function () { location.hash = '#/projetos'; };
    var show = DL.tabify($(el, '.lwrap > div:last-child'), null, 'teoria');
    $(el, '[data-goto]').onclick = function () { show('digitar'); setTimeout(function () { typer && typer.focus(); }, 50); };
    function mkTyper() {
      typer && typer.destroy();
      if (!(l.type || l.code)) { $(el, '#ty').innerHTML = '<p class="muted">Esta lição não tem código para digitar.</p>'; return; }
      $(el, '#tydone').innerHTML = '';
      typer = new DL.Typer($(el, '#ty'), l.type || l.code, lang.hl, {
        onStats: function (s) { $(el, '#ts').innerHTML = statHtml(s); },
        onDone: function (s) {
          var p = prog(lang); p[l.id] = p[l.id] || {}; p[l.id].typed = 1; setProg(lang, p); bestSave(lang.id + ':' + l.id, s);
          $(el, '#tydone').innerHTML = '<span class="ok">Concluído! ' + s.wpm + ' PPM · ' + s.acc + '% de precisão.</span> ' + ((l.ex || []).length ? 'Agora vá para "3 · Praticar".' : '');
          refreshNav();
        }
      });
      $(el, '#ts').innerHTML = statHtml(typer.stats());
    }
    mkTyper(); $(el, '#tyr').onclick = function () { mkTyper(); typer.focus(); };
    var exs = $(el, '#exs');
    if (!(l.ex || []).length) exs.innerHTML = '<p class="muted">Esta lição não tem exercícios. Conclua digitando o código.</p>';
    (l.ex || []).forEach(function (ex, i) {
      DL.exercise(exs, ex, lang.hl, function () { var p = prog(lang); p[l.id] = p[l.id] || {}; p[l.id].ex = p[l.id].ex || {}; p[l.id].ex[i] = 1; setProg(lang, p); refreshNav(); });
      if ((prog(lang)[l.id] || {}).ex && prog(lang)[l.id].ex[i]) exs.lastChild.classList.add('solved');
    });
    function refreshNav() { var s = lstate(lang, l), a = $(el, '.lnav a.on'); a.classList.toggle('done', s.done); a.classList.toggle('part', !s.done && s.part); var st2 = $(a, '.st'); if (st2) st2.textContent = s.done ? '✓' : ''; langMenu(); }
  }
  function statHtml(s) { return '<div class="stat"><b class="ok">' + s.wpm + '</b><small>palavras/min</small></div><div class="stat"><b class="netc">' + s.acc + '%</b><small>precisão</small></div><div class="stat"><b class="bad">' + s.errors + '</b><small>erros</small></div><div class="stat"><b>' + s.pct + '%</b><small>progresso</small></div><div class="stat"><b>' + s.secs + 's</b><small>tempo</small></div>'; }
  function bestSave(k, s) { var b = DL.store.get('best', {}); if (!b[k] || s.wpm > b[k].wpm) b[k] = { wpm: s.wpm, acc: s.acc }; DL.store.set('best', b); }

  /* ---------------- Digitação ---------------- */
  function digitar(el) {
    var lang = L(), items = [];
    lang.modules.forEach(function (m) { m.lessons.forEach(function (l) { if (l.code) items.push({ k: lang.id + ':' + l.id, t: l.title, g: m.title, c: l.type || l.code }); }); });
    (lang.snippets || []).forEach(function (s, i) { items.push({ k: lang.id + ':s' + i, t: s.t, g: 'Trechos extras', c: s.c }); });
    var cur = DL.store.get('dig.' + lang.id, 0); if (cur >= items.length) cur = 0;
    el.innerHTML = '<h1>Digitação de código · ' + lang.name + '</h1><p class="lead">O código aparece em contorno: digite por cima. Quem digita código com precisão erra menos ponto e vírgula, parêntese e aspas, e passa a ler a sintaxe com naturalidade.</p>' +
      '<div class="lwrap"><div class="lnav" id="snl"></div><div><div class="row"><h3 id="snt" style="margin:0"></h3><span class="sp"></span><label class="chips"><label><input type="checkbox" id="ai" checked> pular indentação</label></label><button class="btn sm" id="rnd">Aleatório</button><button class="btn sm" id="rst">Recomeçar</button></div><div class="tstats" id="ts"></div><div id="ty"></div><div id="res" style="margin-top:12px"></div>' +
      '<div class="note" style="margin-top:16px">Dicas: mantenha os olhos no contorno, não no teclado. Precisão primeiro, velocidade depois. Símbolos que mais derrubam iniciantes: <code class="i">{ }</code> <code class="i">[ ]</code> <code class="i">( )</code> <code class="i">;</code> <code class="i">=&gt;</code> <code class="i">-&gt;</code> <code class="i">$</code> <code class="i">:</code></div></div></div>';
    function nav() {
      var best = DL.store.get('best', {}), g = null, h = '';
      items.forEach(function (it, i) { if (it.g !== g) { g = it.g; h += '<div class="mh">' + g + '</div>'; } var b = best[it.k]; h += '<a data-i="' + i + '" class="' + (i === cur ? 'on ' : '') + (b ? 'done' : '') + '"><span class="st">' + (b ? '✓' : '') + '</span>' + it.t + (b ? '<small class="muted mono" style="margin-left:auto">' + b.wpm + '</small>' : '') + '</a>'; });
      $(el, '#snl').innerHTML = h;
      $$(el, '#snl a').forEach(function (a) { a.onclick = function () { cur = +a.dataset.i; DL.store.set('dig.' + lang.id, cur); start(); }; });
    }
    function start() {
      var it = items[cur]; typer && typer.destroy(); nav();
      $(el, '#snt').textContent = it.t; $(el, '#res').innerHTML = '';
      typer = new DL.Typer($(el, '#ty'), it.c, lang.hl, {
        autoIndent: $(el, '#ai').checked,
        onStats: function (s) { $(el, '#ts').innerHTML = statHtml(s); },
        onDone: function (s) {
          var prev = DL.store.get('best', {})[it.k]; bestSave(it.k, s); nav();
          $(el, '#res').innerHTML = '<div class="card"><b class="ok">Trecho concluído!</b> ' + s.wpm + ' palavras/min · ' + s.acc + '% de precisão · ' + s.errors + ' erros' + (prev ? ' · recorde anterior: ' + prev.wpm : '') + '<div class="row" style="margin-top:10px"><button class="btn sm" id="again">Repetir</button>' + (cur < items.length - 1 ? '<button class="btn pri sm" id="next">Próximo trecho ▶</button>' : '') + '</div></div>';
          $(el, '#again').onclick = function () { start(); typer.focus(); };
          var n = $(el, '#next'); if (n) n.onclick = function () { cur++; DL.store.set('dig.' + lang.id, cur); start(); typer.focus(); };
        }
      });
      $(el, '#ts').innerHTML = statHtml(typer.stats());
    }
    $(el, '#ai').onchange = start; $(el, '#rst').onclick = function () { start(); typer.focus(); };
    $(el, '#rnd').onclick = function () { cur = Math.floor(Math.random() * items.length); start(); typer.focus(); };
    start();
  }

  /* ---------------- Desafios ---------------- */
  function desafios(el) {
    var lang = L(), all = [];
    lessons(lang).forEach(function (l) { (l.ex || []).forEach(function (ex, i) { all.push({ ex: ex, l: l, i: i }); }); });
    var f = DL.store.get('dfilt', { t: 'all', m: 'all' }), page = 8;
    var types = [['all', 'Todos'], ['output', 'Qual a saída?'], ['fill', 'Complete'], ['order', 'Ordenar'], ['code', 'Escrever código'], ['choice', 'Conceito']];
    el.innerHTML = '<h1>Desafios de lógica · ' + lang.name + '</h1><p class="lead">Treine o raciocínio: preveja a saída executando o código "na cabeça", complete lacunas, monte programas na ordem certa' + (lang.id === 'javascript' || lang.id === 'react' ? ' e escreva funções que são testadas automaticamente.' : '.') + '</p>' +
      '<div class="card" style="margin-bottom:14px"><div class="row"><span class="chips" id="ft"></span><span class="sp"></span><select id="fm"><option value="all">Todos os módulos</option>' + lang.modules.map(function (m, i) { return '<option value="' + i + '">' + m.title + '</option>'; }).join('') + '</select><button class="btn sm" id="fs">Embaralhar</button></div></div><div id="cnt" class="muted" style="margin-bottom:10px"></div><div id="list"></div><div class="row"><button class="btn" id="more">Carregar mais</button></div>';
    $(el, '#ft').innerHTML = types.filter(function (t) { return t[0] === 'all' || all.some(function (x) { return x.ex.t === t[0]; }); }).map(function (t) { return '<label><input type="radio" name="ft" value="' + t[0] + '" ' + (f.t === t[0] ? 'checked' : '') + '> ' + t[1] + '</label>'; }).join('');
    $(el, '#fm').value = f.m;
    var list = [], shown = 0;
    function build(shuffle) {
      list = all.filter(function (x) { return (f.t === 'all' || x.ex.t === f.t) && (f.m === 'all' || String(x.l.mi) === String(f.m)); });
      if (shuffle) list = DL.shuffle(list);
      var p = prog(lang), solved = list.filter(function (x) { return ((p[x.l.id] || {}).ex || {})[x.i]; }).length;
      $(el, '#cnt').textContent = list.length + ' desafios · ' + solved + ' resolvidos';
      $(el, '#list').innerHTML = ''; shown = 0; more();
    }
    function more() {
      var p = prog(lang);
      list.slice(shown, shown + page).forEach(function (x) {
        var wrap = document.createElement('div'); $(el, '#list').appendChild(wrap);
        wrap.insertAdjacentHTML('beforeend', '<div class="muted" style="font-size:12px;margin:0 0 4px 2px">' + x.l.mod + ' › <a href="#/trilha?l=' + x.l.id + '">' + x.l.title + '</a></div>');
        DL.exercise(wrap, x.ex, lang.hl, function () { var q = prog(lang); q[x.l.id] = q[x.l.id] || {}; q[x.l.id].ex = q[x.l.id].ex || {}; q[x.l.id].ex[x.i] = 1; setProg(lang, q); langMenu(); });
        if (((p[x.l.id] || {}).ex || {})[x.i]) wrap.querySelector('.ex').classList.add('solved');
      });
      shown += page; $(el, '#more').style.display = shown < list.length ? '' : 'none';
    }
    $$(el, '#ft input').forEach(function (r) { r.onchange = function () { f.t = r.value; DL.store.set('dfilt', f); build(); }; });
    $(el, '#fm').onchange = function () { f.m = $(el, '#fm').value; DL.store.set('dfilt', f); build(); };
    $(el, '#fs').onclick = function () { build(true); };
    $(el, '#more').onclick = more;
    build();
  }

  /* ---------------- Projetos ---------------- */
  function projetos(el, P) {
    var lang = L(), stack = lang.id;
    var pid = P.p || DL.store.get('proj', DL.projects[0].id), pr = DL.projects.filter(function (x) { return x.id === pid; })[0] || DL.projects[0];
    var pstate = DL.store.get('pstate.' + stack, {});
    function reqDone(p, li) { var s = (pstate[p.id] || {})[li] || {}; return p.levels[li].req.every(function (r, ri) { return s[ri]; }); }
    function lvDone(p) { var n = 0; p.levels.forEach(function (lv, i) { if (reqDone(p, i)) n++; }); return n; }
    var lvCur = P.n != null ? +P.n : (function () { for (var i = 0; i < pr.levels.length; i++) if (!reqDone(pr, i)) return i; return pr.levels.length - 1; })();
    el.innerHTML = '<h1>Projetos · ' + lang.name + '</h1><p class="lead">Cada projeto tem 5 níveis. Você começa com o mínimo que funciona e vai aumentando a complexidade: persistência, validação, API, autenticação, testes e deploy. As dicas mudam conforme a linguagem escolhida.</p>' +
      '<div class="pwrap"><div class="card plist" style="padding:8px">' + DL.projects.map(function (p) { var d = lvDone(p); return '<a data-p="' + p.id + '" class="' + (p.id === pr.id ? 'on' : '') + '">' + p.title + '<small>' + p.sub + '</small><small class="mono" style="margin-top:4px;color:' + (d ? 'var(--ok)' : 'var(--dim)') + '">nível ' + d + '/5</small></a>'; }).join('') + '</div><div id="pd"></div></div>';
    $$(el, '.plist a').forEach(function (a) { a.onclick = function () { DL.store.set('proj', a.dataset.p); location.hash = '#/projetos?p=' + a.dataset.p; }; });
    DL.store.set('proj', pr.id);
    var pd = $(el, '#pd');
    function draw() {
      var lv = pr.levels[lvCur], unlocked = lvCur === 0 || reqDone(pr, lvCur - 1) || DL.store.get('unlock.' + stack + pr.id + lvCur, false);
      var s = (pstate[pr.id] || {})[lvCur] || {};
      var hint = (lv.how && (lv.how[stack] || (stack === 'react' && lv.how.javascript) || (stack === 'laravel' && lv.how.php))) || '';
      pd.innerHTML = '<div class="card"><div class="row"><h2 style="margin:0">' + pr.title + '</h2><span class="sp"></span><span class="pill">' + pr.domain + '</span></div><p class="muted" style="margin:6px 0 0">' + pr.desc + '</p>' +
        '<div class="levels">' + pr.levels.map(function (x, i) { var d = reqDone(pr, i); return '<div class="lv ' + (d ? 'done ' : '') + (i === lvCur ? 'on ' : '') + (!(i === 0 || reqDone(pr, i - 1)) && !d ? 'locked' : '') + '" data-n="' + i + '"><div class="dot">' + (d ? '✓' : i + 1) + '</div><small>' + x.name + '</small></div>'; }).join('') + '</div>' +
        (!unlocked ? '<div class="lockbox">🔒 Conclua o nível ' + lvCur + ' para liberar este.<br><button class="btn sm" id="unl" style="margin-top:10px">Ver mesmo assim</button></div>' :
          '<div class="row"><h3 style="margin:0">Nível ' + (lvCur + 1) + ' · ' + lv.name + '</h3><span class="stars">' + '★★★★★'.slice(0, lvCur + 1) + '<span style="opacity:.25">' + '★★★★★'.slice(lvCur + 1) + '</span></span></div><p style="margin-top:8px">' + lv.goal + '</p>' +
          '<div class="grid g2" style="margin-top:12px"><div><h3>Requisitos <span class="muted" style="font-weight:400;font-size:12px">(marque conforme concluir)</span></h3><div class="req">' + lv.req.map(function (r, ri) { return '<label class="' + (s[ri] ? 'chk' : '') + '"><input type="checkbox" data-r="' + ri + '" ' + (s[ri] ? 'checked' : '') + '><span>' + r + '</span></label>'; }).join('') + '</div></div>' +
          '<div><h3>Conceitos praticados</h3><div class="chipsrow">' + lv.concepts.map(function (c) { return '<span class="tag">' + c + '</span>'; }).join('') + '</div>' +
          (hint ? '<h3 style="margin-top:14px">Como fazer em ' + lang.name + '</h3><div class="tip">' + hint + '</div>' : '') +
          (lv.extra ? '<h3 style="margin-top:14px">Desafio extra</h3><div class="tip warn">' + lv.extra + '</div>' : '') + '</div></div>' +
          '<div class="row" style="margin-top:16px;border-top:1px solid var(--line);padding-top:12px">' + (lvCur > 0 ? '<button class="btn" data-n="' + (lvCur - 1) + '">◀ Nível ' + lvCur + '</button>' : '') + '<span class="sp"></span>' + (lvCur < 4 ? '<button class="btn ' + (reqDone(pr, lvCur) ? 'pri' : '') + '" data-n="' + (lvCur + 1) + '">Nível ' + (lvCur + 2) + ' ▶</button>' : '') + '</div>') + '</div>';
      $$(pd, '[data-n]').forEach(function (d) { d.onclick = function () { lvCur = +d.dataset.n; draw(); }; });
      var u = $(pd, '#unl'); if (u) u.onclick = function () { DL.store.set('unlock.' + stack + pr.id + lvCur, true); draw(); };
      $$(pd, 'input[data-r]').forEach(function (c) {
        c.onchange = function () {
          pstate[pr.id] = pstate[pr.id] || {}; pstate[pr.id][lvCur] = pstate[pr.id][lvCur] || {}; pstate[pr.id][lvCur][c.dataset.r] = c.checked; DL.store.set('pstate.' + stack, pstate);
          c.parentNode.classList.toggle('chk', c.checked);
          var wasDone = reqDone(pr, lvCur); if (wasDone) draw();
          var a = $(el, '.plist a.on small.mono'); if (a) a.textContent = 'nível ' + lvDone(pr) + '/5';
        };
      });
    }
    draw();
  }


  /* ---------------- Documentação ---------------- */
  function docs(el, P) {
    var keys = Object.keys(DL.docs), cur = P.d || (DL.docs[L().id] ? L().id : DL.store.get('docs', 'python'));
    if (!DL.docs[cur]) cur = 'python';
    DL.store.set('docs', cur);
    el.innerHTML = '<h1>Documentação</h1><p class="lead">Referência rápida: cada comando com sintaxe, explicação e exemplo. Use a busca para achar em todas as linguagens ao mesmo tempo.</p>' +
      '<div class="lwrap"><div class="lnav" id="dnav"></div><div><div class="row" style="margin-bottom:12px"><input id="dq" class="search" placeholder="Buscar comando ou assunto… (ex: grep, map, foreach, volume)"><label class="chips"><label><input type="checkbox" id="dall"> todas as linguagens</label></label></div><div id="dlist"></div></div></div>';
    function nav() {
      var cats = []; DL.docs[cur].forEach(function (d) { if (cats.indexOf(d[0]) < 0) cats.push(d[0]); });
      $(el, '#dnav').innerHTML = '<div class="mh">Linguagens</div>' + keys.map(function (k) { var x = DL.langs[k]; return '<a data-k="' + k + '" class="' + (k === cur ? 'on' : '') + '"><span class="st" style="background:' + x.color + ';border-color:' + x.color + '"></span>' + x.name + '<small class="muted mono" style="margin-left:auto">' + DL.docs[k].length + '</small></a>'; }).join('') +
        '<div class="mh">Categorias</div>' + cats.map(function (c, i) { return '<a data-c="' + i + '">' + c + '</a>'; }).join('');
      $$(el, '#dnav a[data-k]').forEach(function (a) { a.onclick = function () { location.hash = '#/docs?d=' + a.dataset.k; }; });
      $$(el, '#dnav a[data-c]').forEach(function (a) { a.onclick = function () { var t = $(el, '#cat' + a.dataset.c); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    }
    function entry(d, k) {
      var hl = DL.langs[k].hl;
      return '<div class="card" style="margin-bottom:10px"><div class="row"><b class="mono" style="font-size:15px">' + esc(d[1]) + '</b><span class="sp"></span>' + (k !== cur || $(el, '#dall').checked ? '<span class="pill">' + DL.langs[k].name + '</span>' : '') + '<span class="pill">' + d[0] + '</span></div>' +
        '<p style="margin:6px 0 4px">' + esc(d[3]) + '</p><div class="grid g2" style="gap:10px"><div><div class="crumb" style="margin:4px 0 0">Sintaxe</div>' + DL.codeBlock(d[2], hl) + '</div><div><div class="crumb" style="margin:4px 0 0">Exemplo</div>' + DL.codeBlock(d[4], hl) + '</div></div></div>';
    }
    function draw() {
      var q = $(el, '#dq').value.trim().toLowerCase(), all = $(el, '#dall').checked, h = '';
      if (!q && !all) {
        var cats = [];
        DL.docs[cur].forEach(function (d) { if (cats.indexOf(d[0]) < 0) cats.push(d[0]); });
        cats.forEach(function (c, i) { h += '<h3 id="cat' + i + '" style="margin:18px 0 8px;scroll-margin-top:10px">' + c + '</h3>' + DL.docs[cur].filter(function (d) { return d[0] === c; }).map(function (d) { return entry(d, cur); }).join(''); });
      } else {
        var n = 0;
        (all ? keys : [cur]).forEach(function (k) { DL.docs[k].forEach(function (d) { if (!q || d.join(' ').toLowerCase().indexOf(q) > -1) { h += entry(d, k); n++; } }); });
        h = '<p class="muted">' + n + ' resultado(s)</p>' + (h || '');
      }
      $(el, '#dlist').innerHTML = h;
    }
    $(el, '#dq').oninput = draw; $(el, '#dall').onchange = draw;
    nav(); draw();
  }

  /* ---------------- Cola de sintaxe ---------------- */
  function cola(el) {
    var C = DL.compare;
    el.innerHTML = '<h1>Cola de sintaxe</h1><p class="lead">O mesmo conceito em Python, JavaScript e PHP. Aprender a segunda linguagem fica muito mais fácil quando você enxerga que a lógica é a mesma e só a sintaxe muda.</p><div class="row" style="margin-bottom:10px"><input id="cq" class="search" placeholder="Buscar conceito… (ex: laço, lista, função)"></div><div class="card" style="padding:0;overflow:auto"><table class="t" id="ct"></table></div>';
    function draw() {
      var q = $(el, '#cq').value.toLowerCase();
      $(el, '#ct').innerHTML = '<thead><tr><th style="width:170px">Conceito</th><th>Python</th><th>JavaScript</th><th>PHP</th></tr></thead><tbody>' + C.filter(function (r) { return !q || r.join(' ').toLowerCase().indexOf(q) > -1; }).map(function (r) {
        return '<tr><td><b>' + r[0] + '</b></td><td><pre class="code" style="margin:0">' + DL.hl(r[1], 'python') + '</pre></td><td><pre class="code" style="margin:0">' + DL.hl(r[2], 'javascript') + '</pre></td><td><pre class="code" style="margin:0">' + DL.hl(r[3], 'php') + '</pre></td></tr>';
      }).join('') + '</tbody>';
    }
    $(el, '#cq').oninput = draw; draw();
  }

  /* ---------------- Como estudar ---------------- */
  function metodo(el) {
    el.innerHTML = '<h1>Como estudar programação</h1><p class="lead">Programar é uma habilidade prática. O que funciona é ciclo curto de estudo, muito código escrito e erros lidos com calma.</p>' +
      '<div class="grid g4" data-tab="ciclo|O ciclo">' + [['1', 'Entender', 'Leia a lição e o exemplo. Pergunte: o que cada linha faz? Qual é a entrada e qual é a saída?'], ['2', 'Digitar', 'Digite o exemplo por cima do contorno. Seus dedos aprendem a sintaxe e seus olhos aprendem a ler código.'], ['3', 'Resolver', 'Faça os desafios sem olhar a resposta. Errou? Releia o código simulando a execução linha por linha.'], ['4', 'Construir', 'Leve o conceito para um projeto. Comece pelo nível 1 e só suba quando o anterior funcionar.']].map(function (x) { return '<div class="card"><div class="big" style="font-size:26px;color:var(--ok)">' + x[0] + '</div><h3>' + x[1] + '</h3><p class="muted">' + x[2] + '</p></div>'; }).join('') + '</div>' +
      '<div class="grid g2" data-tab="logica|Pensamento lógico"><div class="card"><h3>Decomponha o problema</h3><p>Antes de codar, escreva os passos em português (pseudocódigo). Ex.: "para cada chamado → se está aberto há mais de 24h → marcar como atrasado".</p><h3>Teste de mesa</h3><p>Pegue papel e anote o valor de cada variável a cada linha. É assim que se resolve os desafios "Qual a saída?" e é a melhor forma de achar bugs.</p></div><div class="card"><h3>Padrões que se repetem</h3><ul class="prose" style="font-size:14px"><li><b>Acumulador:</b> total = 0; para cada item, total += item</li><li><b>Contador:</b> conta quantos itens passam numa condição</li><li><b>Maior/menor:</b> guarda o melhor até agora e compara</li><li><b>Filtro:</b> nova lista só com o que interessa</li><li><b>Mapa:</b> transforma cada item em outro</li><li><b>Busca:</b> percorre até achar e para</li></ul></div></div>' +
      '<div class="grid g2" data-tab="erros|Lendo erros"><div class="card"><h3>A mensagem de erro é sua amiga</h3><p>Leia de baixo para cima no Python (traceback) e procure <b>arquivo + linha</b>. Os nomes dizem muito: <code class="i">NameError</code> (variável não existe), <code class="i">TypeError</code> (tipo errado), <code class="i">undefined is not a function</code> (chamou algo que não é função), <code class="i">Undefined variable $x</code> (PHP).</p></div><div class="card"><h3>Quando travar</h3><ul class="prose" style="font-size:14px"><li>Imprima valores: <code class="i">print()</code>, <code class="i">console.log()</code>, <code class="i">dd()</code> no Laravel</li><li>Reduza o problema ao menor código que reproduz o erro</li><li>Explique o código em voz alta (técnica do patinho de borracha)</li><li>Pesquise a mensagem exata de erro</li><li>Peça ajuda mostrando: o que tentou, o que esperava e o que aconteceu</li></ul></div></div>' +
      '<div class="card" data-tab="rotina|Rotina"><h3>Rotina sugerida (45 min por dia)</h3><table class="t"><tr><td class="mono">10 min</td><td>1 lição da trilha (Entender)</td></tr><tr><td class="mono">5 min</td><td>Digitação do exemplo + 1 trecho extra</td></tr><tr><td class="mono">15 min</td><td>Desafios de lógica do módulo</td></tr><tr><td class="mono">15 min</td><td>Avançar um requisito do projeto atual</td></tr></table><p class="muted" style="margin-top:10px">Constância vence maratona: 45 minutos todo dia rendem mais que 5 horas no sábado.</p></div>';
  }

  /* ---------------- roteamento ---------------- */
  var main;
  function route() {
    var h = location.hash.replace(/^#\/?/, ''), parts = h.split('?'), id = parts[0] || 'home', P = {};
    (parts[1] || '').split('&').forEach(function (kv) { var p = kv.split('='); if (p[0]) P[p[0]] = decodeURIComponent(p[1] || ''); });
    if (!PAGES.some(function (p) { return p.id === id; })) id = 'home';
    var pg = PAGES.filter(function (p) { return p.id === id; })[0];
    typer && typer.destroy(); typer = null;
    $$(document, '.menu a').forEach(function (a) { a.classList.toggle('on', a.dataset.id === id); });
    $$(document, '.mi').forEach(function (m) { m.classList.toggle('on', !!m.querySelector('a.on')); });
    DL.closeDd(); $(document, '.top').classList.remove('mob');
    main.innerHTML = '<div class="page ' + (id === 'trilha' && P.l || id === 'digitar' || id === 'docs' ? 'wide' : '') + '"></div>';
    var el = main.firstChild; main.scrollTop = 0;
    ({ home: home, trilha: trilha, digitar: digitar, desafios: desafios, projetos: projetos, docs: docs, cola: cola, metodo: metodo })[id](el, P);
    if (id === 'metodo') DL.tabify(el, 'metodo');
    document.title = pg.t + ' · DevLab';
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') DL.closeDd(); });
  window.addEventListener('DOMContentLoaded', function () {
    var nav = $(document, '.menu');
    nav.innerHTML = MENU.map(function (m) {
      if (m.id) return '<div class="mi"><a href="#/' + m.id + '" data-id="' + m.id + '">' + m.t + '</a></div>';
      return '<div class="mi"><button>' + m.t + '</button><div class="dd">' + m.items.map(function (i) { return '<a href="#/' + i.id + '" data-id="' + i.id + '">' + i.t + '<small>' + i.d + '</small></a>'; }).join('') + '</div></div>';
    }).join('');
    $$(nav, '.mi').forEach(function (m) {
      var b = m.querySelector('button'); if (!b) return;
      b.onclick = function (e) { e.stopPropagation(); var o = m.classList.contains('open'); DL.closeDd(); if (!o) m.classList.add('open'); };
      m.onmouseenter = function () { if (window.innerWidth > 860) { DL.closeDd(); m.classList.add('open'); } };
      m.onmouseleave = function () { if (window.innerWidth > 860) m.classList.remove('open'); };
    });
    $(document, '.burger').onclick = function () { $(document, '.top').classList.toggle('mob'); };
    main = $(document, '.main'); langMenu();
    window.addEventListener('hashchange', route); route();
  });
})();

/* DevLab – núcleo: realce de sintaxe, digitação com contorno e exercícios */
var DL = window.DL = window.DL || {};
DL.langs = DL.langs || {};

DL.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
DL.store = {
  get: function (k, d) { try { var v = localStorage.getItem('devlab.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem('devlab.' + k, JSON.stringify(v)); } catch (e) { } }
};
DL.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

/* ---------------- Realce de sintaxe (retorna uma classe por caractere) ---------------- */
(function () {
  var KW = {
    python: 'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield self print len range int str float bool list dict set tuple input open isinstance super',
    javascript: 'await break case catch class const continue default delete do else export extends false finally for function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield async from console document window Math JSON Promise',
    php: 'abstract and array as break case catch class clone const continue declare default do echo else elseif empty enum extends false final finally fn for foreach function global if implements include interface isset list match namespace new null or print private protected public readonly require require_once return static switch throw trait true try unset use var while yield int string float bool void mixed self parent',
    sql: 'select from where and or not in is null as join inner left right full outer on group by order having limit offset insert into values update set delete create table primary key foreign references index unique default int integer varchar text date datetime timestamp decimal boolean count sum avg min max distinct between like asc desc auto_increment serial alter add drop constraint not exists case when then else end',
  };
  KW.bash = 'sudo cd ls pwd mkdir rmdir touch cp mv rm cat less more head tail grep find chmod chown chgrp echo printf export source ps top htop kill killall systemctl journalctl service apt apt-get yum dnf ip ss netstat ping traceroute curl wget dig nslookup ssh scp rsync tar gzip zip unzip df du free uname whoami id useradd usermod passwd crontab sort uniq wc cut awk sed tee xargs nano vim if then else elif fi for in do done while case esac function return exit read local true false history alias which man git docker';
  KW.docker = 'FROM RUN CMD COPY ADD WORKDIR ENV ARG EXPOSE ENTRYPOINT VOLUME USER LABEL HEALTHCHECK AS docker compose run build ps images exec logs stop start rm rmi pull push tag network volume inspect up down restart prune services image ports volumes environment depends_on networks build context restart healthcheck command';
  KW.text = '';
  KW.laravel = KW.php; KW.react = KW.javascript; KW.blade = KW.php;
  var sets = {}; Object.keys(KW).forEach(function (k) { sets[k] = {}; KW[k].split(' ').forEach(function (w) { sets[k][w] = 1; }); });

  function rules(lang) {
    var R = [];
    if (lang === 'python') R.push([/#[^\n]*/y, 'c'], [/("""[\s\S]*?"""|'''[\s\S]*?''')/y, 's'], [/[fFrRbB]?("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/y, 's']);
    else if (lang === 'sql') R.push([/--[^\n]*/y, 'c'], [/'(?:''|[^'\n])*'/y, 's']);
    else if (lang === 'bash' || lang === 'docker') {
      R.push([/#[^\n]*/y, 'c'], [/"(?:\\.|[^"\\\n])*"/y, 's'], [/'[^'\n]*'/y, 's'], [/\$\{?[A-Za-z_]\w*\}?/y, 'v'], [/(?<![\w-])--?[A-Za-z][\w-]*/y, 'a']);
      if (lang === 'docker') R.push([/[A-Za-z_][\w.-]*(?=:(\s|$))/y, 'f']);
      R.push([/\b\d+(\.\d+)*\b/y, 'n'], [/[A-Za-z_][\w-]*/y, 'w'], [/[{}()[\];,.:=+\-*/%<>!&|?^~@]/y, 'p']);
      return R;
    }
    else if (lang === 'text') {
      R.push([/#{1,6} [^\n]*/y, 'k'], [/`[^`\n]*`/y, 's'], [/\*\*[^*\n]+\*\*/y, 'a'], [/(?<=^|\n)\s*([-*]|\d+\.) /y, 'p'], [/\[[ x]\]/y, 'f']);
      R.push([/[^\n]/y, 'o']);
      return R;
    }
    else {
      R.push([/\{\{--[\s\S]*?--\}\}/y, 'c'], [/\/\/[^\n]*/y, 'c'], [/\/\*[\s\S]*?\*\//y, 'c']);
      if (lang === 'php' || lang === 'laravel') R.push([/#[^\n[]*/y, 'c']);
      R.push([/`(?:\\.|[^`\\])*`/y, 's'], [/"(?:\\.|[^"\\\n])*"/y, 's'], [/'(?:\\.|[^'\\\n])*'/y, 's']);
      if (lang === 'php' || lang === 'laravel') R.push([/\$[A-Za-z_]\w*/y, 'v'], [/<\?php|\?>/y, 't'], [/@[a-z]+/y, 'k']);
      R.push([/<\/?[A-Za-z][\w.]*/y, 't'], [/\/?>/y, 't']);
    }
    R.push([/\b\d+(\.\d+)?\b/y, 'n'], [/[A-Za-z_]\w*(?=\s*\()/y, 'f'], [/[A-Za-z_][\w]*/y, 'w'], [/[{}()[\];,.:=+\-*/%<>!&|?^~@]/y, 'p']);
    return R;
  }
  DL.tokens = function (code, lang) {
    var R = rules(lang), set = sets[lang] || {}, out = new Array(code.length), i = 0;
    var ci = lang === 'sql';
    while (i < code.length) {
      var hit = false;
      for (var r = 0; r < R.length; r++) {
        R[r][0].lastIndex = i; var m = R[r][0].exec(code);
        if (m && m.index === i && m[0].length) {
          var cls = R[r][1];
          if (cls === 'w') cls = set[ci ? m[0].toLowerCase() : m[0]] ? 'k' : (/^[A-Z]/.test(m[0]) && lang !== 'sql' ? 'a' : 'o');
          if (cls === 'f' && set[m[0]]) cls = 'k';
          for (var k = 0; k < m[0].length; k++) out[i + k] = cls;
          i += m[0].length; hit = true; break;
        }
      }
      if (!hit) { out[i] = 'o'; i++; }
    }
    return out;
  };
  DL.hl = function (code, lang) {
    var t = DL.tokens(code, lang), h = '', cur = null, buf = '';
    for (var i = 0; i < code.length; i++) {
      if (t[i] !== cur) { if (buf) h += '<span class="tk-' + cur + '">' + DL.esc(buf) + '</span>'; buf = ''; cur = t[i]; }
      buf += code[i];
    }
    if (buf) h += '<span class="tk-' + cur + '">' + DL.esc(buf) + '</span>';
    return h;
  };
  DL.codeBlock = function (code, lang) { return '<pre class="code">' + DL.hl(code, lang) + '</pre>'; };
})();

/* ---------------- Digitação com contorno ---------------- */
DL.Typer = function (host, code, lang, opt) {
  opt = opt || {};
  code = code.replace(/\t/g, '    ').replace(/[ \t]+$/gm, '').replace(/\s+$/, '');
  var toks = DL.tokens(code, lang), N = code.length, pos = 0, errors = 0, typed = 0, t0 = 0, done = false, errAt = {}, timer = null;
  var autoIndent = opt.autoIndent !== false;
  var html = '';
  for (var i = 0; i < N; i++) {
    var c = code[i];
    if (c === '\n') html += '<span class="ch nl" data-i="' + i + '">↵</span>\n';
    else html += '<span class="ch tk-' + toks[i] + (c === ' ' ? ' sp' : '') + '" data-i="' + i + '">' + DL.esc(c) + '</span>';
  }
  host.innerHTML = '<div class="typer paused" tabindex="0">' + html + '<textarea autocapitalize="off" autocomplete="off" spellcheck="false"></textarea></div>';
  var box = host.querySelector('.typer'), ta = box.querySelector('textarea'), spans = box.querySelectorAll('.ch');
  function skipIndent() { while (autoIndent && pos < N && code[pos] === ' ' && (pos === 0 || code[pos - 1] === '\n' || code[pos - 1] === ' ' && isLead(pos))) { mark(pos, 'ok'); pos++; } }
  function isLead(p) { var k = p; while (k > 0 && code[k - 1] === ' ') k--; return k === 0 || code[k - 1] === '\n'; }
  function mark(p, cls) { var s = spans[p]; if (!s) return; s.classList.remove('cur', 'err'); if (cls) s.classList.add(cls); }
  function cursor() { if (pos < N) { spans[pos].classList.add('cur'); var r = spans[pos].getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.left > b.right - 40 || r.left < b.left) box.scrollLeft += r.left - b.left - b.width / 2; } }
  function stats() {
    var min = t0 ? (Date.now() - t0) / 60000 : 0;
    var wpm = min > 0.02 ? Math.round((typed / 5) / min) : 0, acc = typed + errors ? Math.round(typed / (typed + errors) * 100) : 100;
    return { wpm: wpm, acc: acc, errors: errors, pct: Math.round(pos / N * 100), secs: t0 ? Math.round((Date.now() - t0) / 1000) : 0, hard: Object.keys(errAt).length };
  }
  function input(ch) {
    if (done) return;
    if (!t0) { t0 = Date.now(); timer = setInterval(function () { opt.onStats && opt.onStats(stats()); }, 500); }
    var exp = code[pos];
    if (ch === exp) {
      mark(pos, 'ok'); pos++; typed++;
      if (exp === '\n') skipIndent();
    } else {
      errors++; errAt[pos] = 1; spans[pos].classList.add('err', 'miss');
      var p0 = pos; setTimeout(function () { if (spans[p0]) spans[p0].classList.remove('err'); }, 220);
    }
    if (pos >= N) { done = true; clearInterval(timer); var s = stats(); opt.onStats && opt.onStats(s); opt.onDone && opt.onDone(s); }
    else cursor();
    opt.onStats && opt.onStats(stats());
  }
  ta.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter') { e.preventDefault(); input('\n'); }
    else if (e.key === 'Tab') { e.preventDefault(); var n = 0; while (code[pos] === ' ' && n < 4) { input(' '); n++; } }
    else if (e.key === 'Backspace') { e.preventDefault(); }
    else if (e.key.length === 1) { e.preventDefault(); input(e.key); }
  });
  ta.addEventListener('input', function () { var v = ta.value; ta.value = ''; for (var k = 0; k < v.length; k++) input(v[k] === '\r' ? '\n' : v[k]); });
  box.addEventListener('mousedown', function (e) { e.preventDefault(); ta.focus(); });
  ta.addEventListener('focus', function () { box.classList.add('focus'); box.classList.remove('paused'); });
  ta.addEventListener('blur', function () { box.classList.remove('focus'); if (!done) box.classList.add('paused'); });
  skipIndent(); cursor();
  this.focus = function () { ta.focus(); };
  this.stats = stats;
  this.destroy = function () { clearInterval(timer); };
};

/* ---------------- Exercícios ---------------- */
(function () {
  var TYPES = { output: 'Qual a saída?', fill: 'Complete o código', order: 'Ordene as linhas', code: 'Escreva o código', choice: 'Conceito' };
  function norm(s) { return String(s).trim().replace(/\s+/g, ' ').replace(/\s*([(),;:=\[\]{}])\s*/g, '$1').replace(/["]/g, "'"); }

  /* execução segura de JavaScript num Web Worker (com tempo limite) */
  var WORKER = "self.onmessage=function(e){var logs=[];var con={log:function(){logs.push([].slice.call(arguments).map(function(a){try{return typeof a==='string'?a:JSON.stringify(a)}catch(x){return String(a)}}).join(' '))}};" +
    "function eq(a,b){return JSON.stringify(a)===JSON.stringify(b)}" +
    "try{var f=(new Function('console',e.data.code+'\\n;return typeof '+e.data.fn+'!==\"undefined\"?'+e.data.fn+':undefined;'))(con);" +
    "if(typeof f!=='function')throw new Error('Não encontrei a função '+e.data.fn+'(). Confira o nome.');" +
    "var res=e.data.tests.map(function(t){try{var out=f.apply(null,JSON.parse(JSON.stringify(t[0])));return{ok:eq(out,t[1]),out:out===undefined?'undefined':JSON.stringify(out)}}catch(er){return{ok:false,err:er.message}}});" +
    "postMessage({res:res,logs:logs})}catch(er){postMessage({err:er.message,logs:logs})}};";
  DL.runJS = function (code, fn, tests, cb) {
    var w, done = false, to;
    try { w = new Worker(URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }))); }
    catch (e) { w = null; }
    if (!w) { // plano B: executa na própria página
      try { var self = {}; var postMessage = function (m) { cb(m); }; (new Function('self', 'postMessage', WORKER))(self, postMessage); self.onmessage({ data: { code: code, fn: fn, tests: tests } }); } catch (e) { cb({ err: e.message }); }
      return;
    }
    w.onmessage = function (e) { done = true; clearTimeout(to); w.terminate(); cb(e.data); };
    w.onerror = function (e) { done = true; clearTimeout(to); w.terminate(); cb({ err: e.message || 'Erro de sintaxe' }); e.preventDefault && e.preventDefault(); };
    to = setTimeout(function () { if (!done) { w.terminate(); cb({ err: 'Tempo esgotado (2s). Existe algum laço infinito?' }); } }, 2000);
    w.postMessage({ code: code, fn: fn, tests: tests });
  };

  DL.exercise = function (el, ex, lang, onSolved) {
    var box = document.createElement('div'); box.className = 'ex'; el.appendChild(box);
    var head = '<div class="eh"><span class="pill">' + (TYPES[ex.t] || '') + '</span>' + (ex.lv ? '<span class="stars">' + '★★★'.slice(0, ex.lv) + '</span>' : '') + '</div>';
    var solved = false;
    function win(msg) {
      if (!solved) { solved = true; box.classList.add('solved'); onSolved && onSolved(); }
      fb.className = 'fb ok'; fb.textContent = msg || 'Correto!';
      if (ex.exp && !box.querySelector('.exp')) box.insertAdjacentHTML('beforeend', '<div class="exp">' + ex.exp + '</div>');
    }
    function lose(msg) { fb.className = 'fb bad'; fb.textContent = msg; }
    var fb;
    if (ex.t === 'output' || ex.t === 'choice') {
      var opts = ex.opts.map(function (o, i) { return { o: o, i: i }; }), sh = ex.keep ? opts : DL.shuffle(opts);
      box.innerHTML = head + '<div class="q">' + (ex.q || 'O que este código imprime?') + '</div>' + (ex.code ? DL.codeBlock(ex.code, lang) : '') + sh.map(function (x) { return '<button class="qopt" data-i="' + x.i + '">' + DL.esc(x.o) + '</button>'; }).join('') + '<div class="fb"></div>';
      fb = box.querySelector('.fb');
      Array.prototype.forEach.call(box.querySelectorAll('.qopt'), function (b) {
        b.onclick = function () {
          if (+b.dataset.i === ex.ans) { b.classList.add('right'); win(); }
          else { b.classList.add('wrong'); lose('Ainda não. Leia o código linha por linha e "execute" na cabeça, anotando o valor de cada variável.'); }
        };
      });
    } else if (ex.t === 'fill') {
      var parts = ex.code.split('___'), h = '';
      parts.forEach(function (p, i) { h += DL.hl(p, lang); if (i < parts.length - 1) h += '<input data-i="' + i + '" style="width:' + Math.max(5, String([].concat(ex.ans[i])[0]).length + 2) + 'ch">'; });
      box.innerHTML = head + '<div class="q">' + (ex.q || 'Preencha as lacunas para o código funcionar.') + '</div><pre class="code fillcode">' + h + '</pre><div class="row"><button class="btn pri sm">Verificar</button><button class="btn sm" data-a="hint">Dica</button></div><div class="fb"></div>';
      fb = box.querySelector('.fb');
      var ins = box.querySelectorAll('input');
      function check() {
        var all = true;
        Array.prototype.forEach.call(ins, function (inp, i) {
          var ok = [].concat(ex.ans[i]).some(function (a) { return norm(a) === norm(inp.value); });
          inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok); if (!ok) all = false;
        });
        if (all) win(); else lose('Alguma lacuna não confere (as verdes estão certas).');
      }
      box.querySelector('.btn.pri').onclick = check;
      Array.prototype.forEach.call(ins, function (i) { i.onkeydown = function (e) { if (e.key === 'Enter') check(); }; });
      box.querySelector('[data-a=hint]').onclick = function () { lose('Dica: a primeira lacuna começa com "' + String([].concat(ex.ans[0])[0]).slice(0, 2) + '…"'); };
    } else if (ex.t === 'order') {
      var lines = ex.lines.slice(), pool = DL.shuffle(lines.map(function (l, i) { return { l: l, i: i }; }).concat((ex.extra || []).map(function (l) { return { l: l, i: -1 }; }))), ans = [];
      box.innerHTML = head + '<div class="q">' + (ex.q || 'Clique nas linhas na ordem certa para montar o programa.') + '</div><div class="order"><div class="box"><h4>Linhas disponíveis</h4><div class="pool"></div></div><div class="box"><h4>Seu programa</h4><div class="ans"></div></div></div><div class="row" style="margin-top:10px"><button class="btn pri sm">Verificar</button><button class="btn sm" data-a="reset">Recomeçar</button></div><div class="fb"></div>';
      fb = box.querySelector('.fb');
      var P = box.querySelector('.pool'), A = box.querySelector('.ans');
      function draw() {
        P.innerHTML = pool.map(function (x, k) { return '<button class="ln" data-k="' + k + '">' + DL.hl(x.l, lang) + '</button>'; }).join('');
        A.innerHTML = ans.map(function (x, k) { return '<button class="ln" data-a="' + k + '" title="clique para devolver">' + DL.hl(x.l, lang) + '</button>'; }).join('');
        Array.prototype.forEach.call(P.querySelectorAll('.ln'), function (b) { b.onclick = function () { ans.push(pool.splice(+b.dataset.k, 1)[0]); draw(); }; });
        Array.prototype.forEach.call(A.querySelectorAll('.ln'), function (b) { b.onclick = function () { pool.push(ans.splice(+b.dataset.a, 1)[0]); draw(); }; });
      }
      box.querySelector('.btn.pri').onclick = function () {
        var ok = ans.length === lines.length && ans.every(function (x, k) { return x.l === lines[k]; });
        Array.prototype.forEach.call(A.querySelectorAll('.ln'), function (b, k) { b.classList.toggle('ok', ans[k].l === lines[k]); b.classList.toggle('bad', ans[k].l !== lines[k]); });
        if (ok) win('Programa montado corretamente!'); else lose(ans.length < lines.length ? 'Ainda faltam linhas (' + ans.length + '/' + lines.length + ').' + ((ex.extra || []).length ? ' Atenção: há linhas que sobram e não fazem parte do programa.' : '') : 'A ordem não está certa: as linhas em vermelho estão fora do lugar.');
      };
      box.querySelector('[data-a=reset]').onclick = function () { pool = pool.concat(ans); ans = []; draw(); fb.textContent = ''; };
      draw();
    } else if (ex.t === 'code') {
      var key = 'code.' + (ex.id || ex.fn);
      box.innerHTML = head + '<div class="q">' + ex.q + '</div><textarea class="codeed" spellcheck="false">' + DL.esc(DL.store.get(key, ex.starter || '')) + '</textarea><div class="row" style="margin-top:8px"><button class="btn pri sm">▶ Executar testes</button><button class="btn sm" data-a="reset">Restaurar</button><button class="btn sm" data-a="sol">Ver uma solução</button><span class="muted" style="font-size:12px">JavaScript roda no seu navegador · Tab indenta</span></div><div class="tests"></div><div class="fb"></div>';
      fb = box.querySelector('.fb');
      var ta = box.querySelector('textarea'), T = box.querySelector('.tests');
      ta.onkeydown = function (e) { if (e.key === 'Tab') { e.preventDefault(); var s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 2; } };
      ta.oninput = function () { DL.store.set(key, ta.value); };
      box.querySelector('[data-a=reset]').onclick = function () { ta.value = ex.starter || ''; DL.store.set(key, ta.value); };
      box.querySelector('[data-a=sol]').onclick = function () { if (confirm('Tente mais um pouco antes de ver. Mostrar a solução mesmo assim?')) { ta.value = ex.sol; DL.store.set(key, ta.value); } };
      box.querySelector('.btn.pri').onclick = function () {
        T.innerHTML = '<div>executando…</div>';
        DL.runJS(ta.value, ex.fn, ex.tests, function (r) {
          if (r.err) { T.innerHTML = '<div class="bad">Erro: ' + DL.esc(r.err) + '</div>'; lose('Corrija o erro e tente de novo.'); return; }
          T.innerHTML = r.res.map(function (x, i) {
            var t = ex.tests[i], call = ex.fn + '(' + t[0].map(function (a) { return JSON.stringify(a); }).join(', ') + ')';
            return '<div class="' + (x.ok ? 'ok' : 'bad') + '">' + (x.ok ? '✓ ' : '✗ ') + DL.esc(call) + ' → ' + DL.esc(x.err ? 'erro: ' + x.err : x.out) + (x.ok ? '' : '   (esperado: ' + DL.esc(JSON.stringify(t[1])) + ')') + '</div>';
          }).join('') + (r.logs.length ? '<div>console.log: ' + DL.esc(r.logs.slice(0, 8).join(' | ')) + '</div>' : '');
          var n = r.res.filter(function (x) { return x.ok; }).length;
          if (n === r.res.length) win('Todos os ' + n + ' testes passaram!'); else lose(n + '/' + r.res.length + ' testes passaram.');
        });
      };
    }
  };
})();

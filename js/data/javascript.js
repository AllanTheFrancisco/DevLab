DL.langs.javascript = {
  id: 'javascript', name: 'JavaScript', short: 'JS', tag: 'Linguagem', color: '#f7df1e', hl: 'javascript',
  desc: 'A linguagem da web. Roda no navegador e no servidor (Node.js). Base obrigatória para React.',
  intro: 'JavaScript é a linguagem que dá vida às páginas e a base do React. Aqui os desafios "Escreva o código" rodam de verdade no seu navegador e são corrigidos por testes automáticos.',
  modules: [
    { title: 'Fundamentos', desc: 'let, const, tipos e comparação', lessons: [
      { id: 'js-vars', title: 'let, const e tipos', text: `<p>Declare com <code class="i">const</code> quando o valor não será reatribuído e <code class="i">let</code> quando vai mudar. Evite <code class="i">var</code> (comportamento antigo e confuso).</p><p>Tipos principais: <code class="i">string</code>, <code class="i">number</code> (inteiro e decimal são o mesmo tipo), <code class="i">boolean</code>, <code class="i">undefined</code>, <code class="i">null</code>, <code class="i">object</code>. Template string usa crase e <code class="i">\${}</code>.</p>`,
        code: `const nome = "Ana";
let idade = 28;
idade = idade + 1;

console.log(typeof nome, typeof idade);
console.log(\`\${nome} tem \${idade} anos\`);

const plano = { velocidade: 500, ativo: true };
plano.velocidade = 600; // permitido: o objeto muda, a variável não
console.log(plano);`,
        ex: [
          { t: 'output', code: `console.log("5" + 3, "5" - 3);`, opts: ['53 2', '8 2', '53 53', '8 "2"'], ans: 0, exp: 'Com + e uma string, o JS concatena ("53"). Com -, ele converte para número (2). Por isso sempre converta com Number() antes de somar.' },
          { t: 'choice', q: 'O que acontece em <code class="i">const x = 1; x = 2;</code>?', opts: ['TypeError: Assignment to constant variable', 'x passa a valer 2', 'x continua 1 sem erro', 'x vira undefined'], ans: 0 },
          { t: 'fill', q: 'Monte o texto com template string.', code: `const host = "8.8.8.8";
console.log(___Pingando \${host}___);`, ans: ['`', '`'], exp: 'Template strings usam crase (`), não aspas.' }
        ] },
      { id: 'js-cmp', title: '=== e valores "falsy"', text: `<p>Use sempre <code class="i">===</code> (igualdade estrita: compara valor E tipo). O <code class="i">==</code> converte tipos e gera surpresas.</p><p>Valores <b>falsy</b> (contam como falso num if): <code class="i">false, 0, "", null, undefined, NaN</code>. Todo o resto é truthy, inclusive <code class="i">"0"</code> e <code class="i">[]</code>.</p>`,
        code: `console.log(1 == "1");   // true  (converte)
console.log(1 === "1");  // false (tipos diferentes)

const usuario = null;
const nome = usuario?.nome ?? "visitante";
console.log(nome);

if ([]) console.log("array vazio é truthy!");`,
        ex: [
          { t: 'output', code: `console.log(0 == "", 0 === "");`, opts: ['true false', 'false false', 'true true', 'false true'], ans: 0 },
          { t: 'output', code: `const qtd = 0;
console.log(qtd || 10, qtd ?? 10);`, opts: ['10 0', '0 10', '10 10', '0 0'], ans: 0, exp: '|| troca qualquer falsy (0 incluso). ?? só troca null/undefined, por isso mantém o 0.' }
        ] }
    ] },
    { title: 'Controle de fluxo', desc: 'if, switch, laços', lessons: [
      { id: 'js-if', title: 'if, ternário e switch', text: `<p>Mesma lógica do Python, com chaves <code class="i">{}</code> e parênteses na condição. O <b>ternário</b> <code class="i">cond ? a : b</code> é um if curto que devolve um valor.</p>`,
        code: `function classificarLatencia(ms) {
  if (ms < 30) {
    return "ótima";
  } else if (ms < 100) {
    return "boa";
  }
  return "ruim";
}

const status = 200;
const ok = status === 200 ? "online" : "falha";

switch (status) {
  case 200: console.log("OK"); break;
  case 404: console.log("Não encontrado"); break;
  default: console.log("Outro");
}`,
        ex: [
          { t: 'code', id: 'js-faixa', q: 'Escreva <code class="i">faixaEtaria(idade)</code> que retorna <b>"criança"</b> (&lt; 12), <b>"adolescente"</b> (12 a 17) ou <b>"adulto"</b> (18+).', fn: 'faixaEtaria',
            starter: `function faixaEtaria(idade) {
  // seu código aqui
}`, sol: `function faixaEtaria(idade) {
  if (idade < 12) return "criança";
  if (idade < 18) return "adolescente";
  return "adulto";
}`, tests: [[[5], 'criança'], [[12], 'adolescente'], [[17], 'adolescente'], [[18], 'adulto'], [[40], 'adulto']] },
          { t: 'output', code: `const x = 7;
console.log(x > 5 ? (x > 10 ? "A" : "B") : "C");`, opts: ['B', 'A', 'C', 'undefined'], ans: 0 }
        ] },
      { id: 'js-loops', title: 'for, for...of e while', text: `<p><code class="i">for (let i = 0; i &lt; n; i++)</code> é o laço clássico com contador. <code class="i">for...of</code> percorre os valores de um array. <code class="i">while</code> repete enquanto a condição for verdadeira.</p>`,
        code: `const portas = [22, 80, 443];

for (let i = 0; i < portas.length; i++) {
  console.log(i, portas[i]);
}

for (const porta of portas) {
  console.log("Porta", porta);
}

let tentativas = 0;
while (tentativas < 3) {
  tentativas++;
}
console.log(tentativas);`,
        ex: [
          { t: 'code', id: 'js-somaate', q: 'Escreva <code class="i">somaAte(n)</code> que retorna a soma de 1 até n (ex.: somaAte(4) = 10). Use um laço.', fn: 'somaAte',
            starter: `function somaAte(n) {
  let total = 0;
  // laço aqui
  return total;
}`, sol: `function somaAte(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) total += i;
  return total;
}`, tests: [[[1], 1], [[4], 10], [[10], 55], [[100], 5050], [[0], 0]] },
          { t: 'output', code: `let s = "";
for (let i = 3; i > 0; i--) {
  s += i;
}
console.log(s);`, opts: ['321', '6', '123', '3210'], ans: 0, exp: 's começa como string, então += concatena: "3" → "32" → "321".' }
        ] }
    ] },
    { title: 'Funções', desc: 'function, arrow e callbacks', lessons: [
      { id: 'js-fn', title: 'Funções e arrow functions', text: `<p>Funções podem ser declaradas com <code class="i">function</code> ou como <b>arrow function</b> <code class="i">(a, b) =&gt; a + b</code>. Arrow com uma expressão devolve o valor sem precisar de return.</p><p>Em JS, funções são valores: podem ser guardadas em variáveis e passadas para outras funções (<b>callbacks</b>). É a base de map, filter e dos eventos.</p>`,
        code: `function saudacao(nome = "visitante") {
  return \`Olá, \${nome}!\`;
}

const dobro = (n) => n * 2;
const somar = (a, b) => {
  const total = a + b;
  return total;
};

function aplicar(lista, fn) {
  const resultado = [];
  for (const item of lista) resultado.push(fn(item));
  return resultado;
}

console.log(saudacao(), dobro(21), aplicar([1, 2, 3], dobro));`,
        ex: [
          { t: 'code', id: 'js-par', q: 'Crie a arrow function <code class="i">ehPar</code> que retorna <b>true</b> se o número for par.', fn: 'ehPar',
            starter: `const ehPar = (n) => {
  // ...
};`, sol: `const ehPar = (n) => n % 2 === 0;`, tests: [[[2], true], [[7], false], [[0], true], [[-4], true]] },
          { t: 'output', code: `const f = (x) => { x * 2 };
console.log(f(5));`, opts: ['undefined', '10', '5', 'Erro'], ans: 0, exp: 'Com chaves, a arrow precisa de return explícito. Sem chaves (x => x * 2) o retorno é automático.' }
        ] }
    ] },
    { title: 'Arrays', desc: 'Métodos e funções de alta ordem', lessons: [
      { id: 'js-arr', title: 'Arrays básicos', text: `<p>Arrays guardam listas: <code class="i">push</code> adiciona no fim, <code class="i">pop</code> remove do fim, <code class="i">includes</code> verifica se existe, <code class="i">indexOf</code> acha a posição, <code class="i">slice</code> copia um pedaço e <code class="i">length</code> é o tamanho.</p>`,
        code: `const hosts = ["8.8.8.8", "1.1.1.1"];
hosts.push("9.9.9.9");
console.log(hosts.length, hosts.includes("1.1.1.1"));
console.log(hosts.indexOf("9.9.9.9"), hosts.slice(0, 2));

const copia = [...hosts, "4.4.4.4"];
const [primeiro, ...resto] = copia;
console.log(primeiro, resto.length);`,
        ex: [
          { t: 'output', code: `const a = [1, 2, 3];
const b = a;
b.push(4);
console.log(a.length);`, opts: ['4', '3', 'undefined', 'Erro'], ans: 0, exp: 'Arrays são passados por referência. Para copiar: const b = [...a].' },
          { t: 'code', id: 'js-maior', q: 'Escreva <code class="i">maior(lista)</code> que retorna o maior número sem usar Math.max (padrão "maior até agora").', fn: 'maior',
            starter: `function maior(lista) {
  let m = lista[0];
  // percorra e compare
  return m;
}`, sol: `function maior(lista) {
  let m = lista[0];
  for (const n of lista) if (n > m) m = n;
  return m;
}`, tests: [[[[3, 9, 2]], 9], [[[-5, -1, -9]], -1], [[[7]], 7], [[[1, 50, 50, 3]], 50]] }
        ] },
      { id: 'js-hof', title: 'map, filter e reduce', text: `<ul><li><code class="i">map</code> transforma cada item e devolve um novo array do mesmo tamanho</li><li><code class="i">filter</code> devolve só os itens que passam no teste</li><li><code class="i">reduce</code> acumula tudo em um único valor</li><li><code class="i">find</code> devolve o primeiro que passa no teste</li></ul><div class="tip">Esses métodos não alteram o array original. É exatamente o estilo usado no React.</div>`,
        code: `const chamados = [
  { id: 1, status: "aberto", horas: 5 },
  { id: 2, status: "fechado", horas: 2 },
  { id: 3, status: "aberto", horas: 30 },
];

const abertos = chamados.filter((c) => c.status === "aberto");
const ids = abertos.map((c) => c.id);
const totalHoras = chamados.reduce((soma, c) => soma + c.horas, 0);
const atrasado = chamados.find((c) => c.horas > 24);

console.log(ids, totalHoras, atrasado.id);`,
        ex: [
          { t: 'code', id: 'js-somapares', q: 'Escreva <code class="i">somaPares(lista)</code> usando <b>filter</b> e <b>reduce</b>.', fn: 'somaPares',
            starter: `function somaPares(lista) {
  return lista
    // .filter(...)
    // .reduce(...)
}`, sol: `function somaPares(lista) {
  return lista.filter((n) => n % 2 === 0).reduce((s, n) => s + n, 0);
}`, tests: [[[[1, 2, 3, 4]], 6], [[[1, 3]], 0], [[[]], 0], [[[10, 20, 5]], 30]] },
          { t: 'code', id: 'js-ativos', q: 'Escreva <code class="i">nomesAtivos(usuarios)</code> que devolve só os <b>nomes</b> dos usuários com <code class="i">ativo: true</code>.', fn: 'nomesAtivos',
            starter: `function nomesAtivos(usuarios) {

}`, sol: `function nomesAtivos(usuarios) {
  return usuarios.filter((u) => u.ativo).map((u) => u.nome);
}`, tests: [[[[{ nome: 'Ana', ativo: true }, { nome: 'Bia', ativo: false }, { nome: 'Caio', ativo: true }]], ['Ana', 'Caio']], [[[]], []]] },
          { t: 'output', code: `console.log([1, 2, 3].map((n) => n * 10).filter((n) => n > 10));`, opts: ['[20, 30]', '[10, 20, 30]', '[2, 3]', '[30]'], ans: 0 }
        ] }
    ] },
    { title: 'Objetos', desc: 'Objetos, desestruturação e JSON', lessons: [
      { id: 'js-obj', title: 'Objetos e desestruturação', text: `<p>Objetos agrupam dados em pares chave: valor. A <b>desestruturação</b> extrai propriedades em variáveis e o <b>spread</b> (<code class="i">...</code>) copia/mescla objetos. <code class="i">JSON.stringify</code> e <code class="i">JSON.parse</code> convertem para texto e de volta.</p>`,
        code: `const cliente = { nome: "Carlos", plano: "500MB", cidade: "Londrina" };

const { nome, plano } = cliente;
console.log(nome, plano);

const atualizado = { ...cliente, plano: "1GB" };
console.log(cliente.plano, atualizado.plano);

for (const [chave, valor] of Object.entries(cliente)) {
  console.log(chave, valor);
}

const texto = JSON.stringify(cliente);
console.log(JSON.parse(texto).cidade);`,
        ex: [
          { t: 'code', id: 'js-agrupa', q: 'Escreva <code class="i">contarPorStatus(chamados)</code> que retorna um objeto com a quantidade de cada status. Ex.: <code class="i">{ aberto: 2, fechado: 1 }</code>.', fn: 'contarPorStatus',
            starter: `function contarPorStatus(chamados) {
  const contagem = {};
  // para cada chamado, some 1 em contagem[status]
  return contagem;
}`, sol: `function contarPorStatus(chamados) {
  const contagem = {};
  for (const c of chamados) contagem[c.status] = (contagem[c.status] || 0) + 1;
  return contagem;
}`, tests: [[[[{ status: 'aberto' }, { status: 'fechado' }, { status: 'aberto' }]], { aberto: 2, fechado: 1 }], [[[]], {}]] },
          { t: 'output', code: `const a = { x: 1, y: 2 };
const b = { ...a, y: 5 };
console.log(a.y, b.y);`, opts: ['2 5', '5 5', '2 2', '5 2'], ans: 0 }
        ] },
      { id: 'js-str', title: 'Strings na prática', text: `<p>Métodos úteis: <code class="i">split</code>, <code class="i">join</code>, <code class="i">trim</code>, <code class="i">includes</code>, <code class="i">startsWith</code>, <code class="i">toUpperCase</code>, <code class="i">padStart</code>, <code class="i">replaceAll</code>. <code class="i">Number()</code> converte texto em número.</p>`,
        code: `const ip = " 192.168.0.10 ".trim();
const octetos = ip.split(".").map(Number);
console.log(octetos);

const binario = octetos.map((o) => o.toString(2).padStart(8, "0")).join(".");
console.log(binario);
console.log(ip.startsWith("192.168"));`,
        ex: [
          { t: 'code', id: 'js-ipv4', q: 'Escreva <code class="i">ipValido(ip)</code>: 4 partes separadas por ponto, cada uma só com dígitos e entre 0 e 255.', fn: 'ipValido',
            starter: `function ipValido(ip) {
  const partes = ip.split(".");

}`, sol: `function ipValido(ip) {
  const partes = ip.split(".");
  if (partes.length !== 4) return false;
  return partes.every((p) => /^\\d+$/.test(p) && Number(p) <= 255);
}`, tests: [[['192.168.0.1'], true], [['255.255.255.255'], true], [['256.1.1.1'], false], [['10.0.0'], false], [['10.0.a.1'], false], [['0.0.0.0'], true]] },
          { t: 'output', code: `console.log("a-b-c".split("-").reverse().join(""));`, opts: ['cba', 'c-b-a', '["c","b","a"]', 'abc'], ans: 0 }
        ] }
    ] },
    { title: 'Assíncrono', desc: 'Promises, async/await e fetch', lessons: [
      { id: 'js-async', title: 'async/await e fetch', text: `<p>Operações demoradas (rede, disco) não travam o JavaScript: elas devolvem uma <b>Promise</b>, um "valor que chega depois". Com <code class="i">async/await</code> você escreve código assíncrono como se fosse sequencial. Trate erros com <code class="i">try/catch</code>.</p><div class="tip">fetch só rejeita em erro de rede. Status 404/500 chegam normalmente, então confira <code class="i">resposta.ok</code>.</div>`,
        code: `async function buscarUsuario(id) {
  try {
    const resposta = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);
    if (!resposta.ok) throw new Error(\`HTTP \${resposta.status}\`);
    const usuario = await resposta.json();
    console.log(usuario.name);
  } catch (erro) {
    console.error("Falhou:", erro.message);
  }
}

buscarUsuario(1);
console.log("isso aparece antes do nome!");`,
        ex: [
          { t: 'output', q: 'Em que ordem as mensagens aparecem?', code: `console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");`, opts: ['A C B', 'A B C', 'B A C', 'C A B'], ans: 0, exp: 'O callback do setTimeout vai para a fila e só roda quando o código síncrono atual termina, mesmo com 0 ms.' },
          { t: 'fill', q: 'Espere a resposta e converta para JSON.', code: `async function carregar() {
  const r = ___ fetch("/api/chamados");
  const dados = await r.___();
  return dados;
}`, ans: ['await', 'json'] }
        ] }
    ] },
    { title: 'Navegador', desc: 'DOM e eventos', lessons: [
      { id: 'js-dom', title: 'DOM e eventos', text: `<p>O <b>DOM</b> é a página vista pelo JavaScript. <code class="i">document.querySelector</code> encontra elementos; <code class="i">textContent</code> e <code class="i">classList</code> alteram conteúdo e estilo; <code class="i">addEventListener</code> reage a cliques, teclas e envios de formulário.</p>`,
        code: `const form = document.querySelector("#form-tarefa");
const input = document.querySelector("#nova-tarefa");
const lista = document.querySelector("#lista");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = input.value.trim();
  if (!texto) return;

  const item = document.createElement("li");
  item.textContent = texto;
  item.addEventListener("click", () => item.classList.toggle("feito"));
  lista.appendChild(item);
  input.value = "";
});`,
        ex: [
          { t: 'choice', q: 'Para que serve <code class="i">evento.preventDefault()</code> no submit?', opts: ['Impede o recarregamento da página pelo formulário', 'Apaga o formulário', 'Cancela todos os eventos da página', 'Valida os campos'], ans: 0 },
          { t: 'order', q: 'Ao clicar no botão, mostre "Salvo!" no parágrafo #msg.', lines: ['const botao = document.querySelector("#salvar");', 'const msg = document.querySelector("#msg");', 'botao.addEventListener("click", () => {', '  msg.textContent = "Salvo!";', '});'] }
        ] },
      { id: 'js-class', title: 'Classes e módulos', text: `<p>Classes em JS funcionam como em Python: <code class="i">constructor</code>, métodos e <code class="i">this</code>. Projetos modernos separam o código em <b>módulos</b> com <code class="i">export</code> e <code class="i">import</code>.</p>`,
        code: `export class Host {
  constructor(ip, nome) {
    this.ip = ip;
    this.nome = nome;
    this.historico = [];
  }

  registrar(online) {
    this.historico.push({ online, quando: new Date() });
  }

  get uptime() {
    const ok = this.historico.filter((h) => h.online).length;
    return this.historico.length ? (ok / this.historico.length) * 100 : 0;
  }
}

// em outro arquivo:
// import { Host } from "./host.js";`,
        ex: [
          { t: 'code', id: 'js-classe', q: 'Complete a classe <code class="i">Contador</code>: <code class="i">incrementar()</code> soma 1 e <code class="i">valor</code> guarda o total. A função <code class="i">testar(n)</code> já cria o contador e incrementa n vezes.', fn: 'testar',
            starter: `class Contador {
  constructor() {
    this.valor = 0;
  }
  incrementar() {
    // ...
  }
}

function testar(n) {
  const c = new Contador();
  for (let i = 0; i < n; i++) c.incrementar();
  return c.valor;
}`, sol: `class Contador {
  constructor() {
    this.valor = 0;
  }
  incrementar() {
    this.valor++;
  }
}

function testar(n) {
  const c = new Contador();
  for (let i = 0; i < n; i++) c.incrementar();
  return c.valor;
}`, tests: [[[0], 0], [[3], 3], [[10], 10]] }
        ] }
    ] }
  ],
  snippets: [
    { t: 'Fetch com tratamento', c: `async function getJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(\`Erro \${r.status}\`);
  return r.json();
}` },
    { t: 'Debounce', c: `function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}` },
    { t: 'Agrupar com reduce', c: `const porCidade = clientes.reduce((acc, c) => {
  (acc[c.cidade] ||= []).push(c);
  return acc;
}, {});` }
  ]
};

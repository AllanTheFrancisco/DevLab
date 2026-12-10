DL.langs.react = {
  id: 'react', name: 'React', short: 'Re', tag: 'Biblioteca JS', color: '#61dafb', hl: 'react',
  desc: 'Biblioteca de interfaces usada no front-end web do time. Componentes, estado, efeitos e consumo de API.',
  intro: 'React monta a interface com componentes: funções que recebem dados (props) e devolvem JSX. Quando o estado muda, o React redesenha só o necessário. Faça antes a trilha de JavaScript até Arrays e Objetos.',
  modules: [
    { title: 'Componentes', desc: 'JSX e props', lessons: [
      { id: 'rx-jsx', title: 'Componentes e JSX', text: `<p>Um componente é uma função com nome em <b>MaiúsculaInicial</b> que retorna <b>JSX</b>, uma sintaxe parecida com HTML. Diferenças importantes: <code class="i">className</code> no lugar de class, expressões JS entre <code class="i">{ }</code> e um único elemento raiz (use <code class="i">&lt;&gt;...&lt;/&gt;</code> se precisar).</p><div class="tip">Crie um projeto com <code class="i">npm create vite@latest meu-app -- --template react</code>.</div>`,
        code: `function Cabecalho() {
  const usuario = "Ana";
  const hora = new Date().getHours();

  return (
    <header className="topo">
      <h1>Painel de chamados</h1>
      <p>{hora < 12 ? "Bom dia" : "Boa tarde"}, {usuario}!</p>
    </header>
  );
}

export default function App() {
  return (
    <>
      <Cabecalho />
      <main>Conteúdo</main>
    </>
  );
}`,
        ex: [
          { t: 'choice', q: 'Por que o JSX usa <code class="i">className</code> em vez de <code class="i">class</code>?', opts: ['Porque class é palavra reservada do JavaScript', 'Por estilo', 'Porque class não existe em HTML', 'Para funcionar no CSS'], ans: 0 },
          { t: 'choice', q: 'Qual destes JSX é <b>inválido</b>?', keep: true, opts: ['return <h1>A</h1><p>B</p>;', 'return <><h1>A</h1><p>B</p></>;', 'return <div><h1>A</h1></div>;', 'return <p>{1 + 1}</p>;'], ans: 0, exp: 'Um componente retorna um único elemento raiz. Envolva em <div> ou em fragmento <>…</>.' }
        ] },
      { id: 'rx-props', title: 'Props', text: `<p><b>Props</b> são os parâmetros do componente, passados como atributos. São somente leitura: o componente filho não altera as props que recebe. <code class="i">children</code> é o conteúdo entre as tags.</p>`,
        code: `function Badge({ status }) {
  const cores = { aberto: "orange", fechado: "green" };
  return <span style={{ color: cores[status] }}>{status}</span>;
}

function Card({ titulo, children }) {
  return (
    <section className="card">
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <Card titulo="Chamado #42">
      <p>Cliente sem sinal</p>
      <Badge status="aberto" />
    </Card>
  );
}`,
        ex: [
          { t: 'fill', q: 'Receba a prop nome com desestruturação.', code: `function Ola(___) {
  return <p>Olá, {nome}</p>;
}`, ans: [['{nome}', '{ nome }']] },
          { t: 'choice', q: 'No exemplo, o que é <code class="i">children</code> dentro de Card?', opts: ['O <p> e o <Badge> colocados entre <Card> e </Card>', 'A prop titulo', 'Os componentes filhos do App', 'Um array de strings'], ans: 0 }
        ] }
    ] },
    { title: 'Estado e eventos', desc: 'useState, eventos e formulários', lessons: [
      { id: 'rx-state', title: 'useState', text: `<p><code class="i">useState</code> guarda um valor que, ao mudar, faz o componente ser desenhado de novo. Ele devolve <code class="i">[valor, setValor]</code>.</p><div class="tip warn">Nunca altere o estado diretamente (<code class="i">lista.push(x)</code>). Crie um novo valor: <code class="i">setLista([...lista, x])</code>. Para objetos: <code class="i">setForm({ ...form, nome })</code>.</div>`,
        code: `import { useState } from "react";

export default function Contador() {
  const [valor, setValor] = useState(0);
  const [historico, setHistorico] = useState([]);

  function incrementar() {
    setValor((v) => v + 1);
    setHistorico((h) => [...h, new Date().toLocaleTimeString()]);
  }

  return (
    <div>
      <p>Cliques: {valor}</p>
      <button onClick={incrementar}>+1</button>
      <button onClick={() => setValor(0)}>Zerar</button>
      <small>{historico.length} registros</small>
    </div>
  );
}`,
        ex: [
          { t: 'code', id: 'rx-add', q: 'Lógica de estado sem mutação: escreva <code class="i">adicionarTarefa(lista, texto)</code> que retorna um <b>novo</b> array com <code class="i">{ texto, feita: false }</code> no final, sem alterar a lista original.', fn: 'adicionarTarefa',
            starter: `function adicionarTarefa(lista, texto) {
  // não use lista.push!
}`, sol: `function adicionarTarefa(lista, texto) {
  return [...lista, { texto, feita: false }];
}`, tests: [[[[], 'A'], [{ texto: 'A', feita: false }]], [[[{ texto: 'A', feita: true }], 'B'], [{ texto: 'A', feita: true }, { texto: 'B', feita: false }]]] },
          { t: 'code', id: 'rx-toggle', q: 'Escreva <code class="i">alternarTarefa(lista, indice)</code> que retorna um novo array invertendo <code class="i">feita</code> só no item do índice. Dica: <code class="i">map</code> com o segundo parâmetro (índice).', fn: 'alternarTarefa',
            starter: `function alternarTarefa(lista, indice) {
  return lista.map((t, i) => /* ... */);
}`, sol: `function alternarTarefa(lista, indice) {
  return lista.map((t, i) => (i === indice ? { ...t, feita: !t.feita } : t));
}`, tests: [[[[{ texto: 'A', feita: false }, { texto: 'B', feita: false }], 1], [{ texto: 'A', feita: false }, { texto: 'B', feita: true }]], [[[{ texto: 'A', feita: true }], 0], [{ texto: 'A', feita: false }]]] },
          { t: 'output', q: 'Depois de um clique, quanto aparece na tela?', code: `const [n, setN] = useState(0);
function clique() {
  setN(n + 1);
  setN(n + 1);
}`, opts: ['1', '2', '0', 'Erro'], ans: 0, exp: 'As duas chamadas usam o mesmo n (0). Para somar 2, use a forma de função: setN(v => v + 1) duas vezes.' }
        ] },
      { id: 'rx-forms', title: 'Eventos e formulários', text: `<p>Em React os campos costumam ser <b>controlados</b>: o valor vem do estado e cada digitação atualiza o estado via <code class="i">onChange</code>. No envio, use <code class="i">e.preventDefault()</code> para não recarregar a página.</p>`,
        code: `import { useState } from "react";

export default function NovoChamado({ onCriar }) {
  const [form, setForm] = useState({ assunto: "", prioridade: "media" });
  const [erro, setErro] = useState("");

  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function enviar(e) {
    e.preventDefault();
    if (form.assunto.trim().length < 5) {
      setErro("Descreva melhor o problema");
      return;
    }
    onCriar(form);
    setForm({ assunto: "", prioridade: "media" });
  }

  return (
    <form onSubmit={enviar}>
      <input name="assunto" value={form.assunto} onChange={alterar} />
      <select name="prioridade" value={form.prioridade} onChange={alterar}>
        <option value="baixa">Baixa</option>
        <option value="media">Média</option>
        <option value="alta">Alta</option>
      </select>
      {erro && <p className="erro">{erro}</p>}
      <button>Abrir chamado</button>
    </form>
  );
}`,
        ex: [
          { t: 'choice', q: 'O que <code class="i">[e.target.name]: e.target.value</code> faz no setForm?', opts: ['Usa o atributo name do campo como chave do objeto', 'Cria um array', 'Lê o valor antigo', 'Valida o campo'], ans: 0 },
          { t: 'choice', q: 'O que acontece com <code class="i">onClick={salvar()}</code> (com parênteses)?', opts: ['salvar é executada na renderização, não no clique', 'Funciona igual a onClick={salvar}', 'Erro de sintaxe', 'Executa duas vezes no clique'], ans: 0, exp: 'Passe a função, não o resultado dela: onClick={salvar} ou onClick={() => salvar(id)}.' }
        ] }
    ] },
    { title: 'Listas e condicionais', desc: 'map com key e renderização condicional', lessons: [
      { id: 'rx-listas', title: 'Listas e key', text: `<p>Para mostrar uma lista, transforme o array em JSX com <code class="i">map</code>. Cada item precisa de uma <code class="i">key</code> única e estável (de preferência o id, não o índice). Renderização condicional: <code class="i">cond &amp;&amp; &lt;X/&gt;</code> ou ternário.</p>`,
        code: `export default function ListaChamados({ chamados, filtro }) {
  const visiveis = chamados.filter(
    (c) => filtro === "todos" || c.status === filtro
  );

  if (visiveis.length === 0) {
    return <p>Nenhum chamado.</p>;
  }

  return (
    <ul>
      {visiveis.map((c) => (
        <li key={c.id} className={c.prioridade === "alta" ? "urgente" : ""}>
          #{c.id} {c.assunto}
          {c.status === "aberto" && <strong> - aberto</strong>}
        </li>
      ))}
    </ul>
  );
}`,
        ex: [
          { t: 'code', id: 'rx-filtro', q: 'Escreva <code class="i">filtrarChamados(chamados, busca)</code> que retorna os chamados cujo <code class="i">assunto</code> contém o texto buscado, <b>sem diferenciar maiúsculas</b>. Busca vazia retorna todos.', fn: 'filtrarChamados',
            starter: `function filtrarChamados(chamados, busca) {

}`, sol: `function filtrarChamados(chamados, busca) {
  const q = busca.trim().toLowerCase();
  return chamados.filter((c) => c.assunto.toLowerCase().includes(q));
}`, tests: [[[[{ id: 1, assunto: 'Sem Sinal' }, { id: 2, assunto: 'Lentidão' }], 'sinal'], [{ id: 1, assunto: 'Sem Sinal' }]], [[[{ id: 1, assunto: 'A' }], ''], [{ id: 1, assunto: 'A' }]]] },
          { t: 'output', q: 'O que aparece na tela quando <code class="i">qtd = 0</code>?', code: `<p>{qtd && "Há itens"}</p>`, opts: ['0', 'Nada', 'Há itens', 'false'], ans: 0, exp: 'Pegadinha clássica: 0 && x devolve 0, e o React desenha números. Use qtd > 0 && "..." .' }
        ] }
    ] },
    { title: 'Efeitos e dados', desc: 'useEffect e consumo de API', lessons: [
      { id: 'rx-effect', title: 'useEffect e fetch', text: `<p><code class="i">useEffect</code> roda código "fora" da renderização: buscar dados, timers, assinaturas. O array de dependências controla quando ele roda: <code class="i">[]</code> só ao montar; <code class="i">[id]</code> sempre que id mudar. Retorne uma função de limpeza quando necessário.</p>`,
        code: `import { useEffect, useState } from "react";

export default function Chamados() {
  const [dados, setDados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch("/api/chamados")
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then((json) => setDados(json.data))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) return <p>Carregando...</p>;
  if (erro) return <p>Erro: {erro}</p>;
  return <p>{dados.length} chamados</p>;
}`,
        ex: [
          { t: 'choice', q: 'O que acontece se o useEffect que chama setDados <b>não</b> tiver o array de dependências?', opts: ['Roda após toda renderização: setDados → nova renderização → efeito de novo (loop)', 'Roda uma vez só', 'Nunca roda', 'Dá erro de compilação'], ans: 0 },
          { t: 'fill', q: 'Atualize o relógio a cada segundo e limpe o timer ao desmontar.', code: `useEffect(() => {
  const id = setInterval(() => setAgora(new Date()), 1000);
  return () => ___(id);
}, []);`, ans: ['clearInterval'] }
        ] },
      { id: 'rx-hooks', title: 'Hooks personalizados e Context', text: `<p>Quando a mesma lógica aparece em vários componentes, extraia um <b>custom hook</b>: uma função que começa com <code class="i">use</code> e usa outros hooks. Para dados globais (usuário logado, tema), use <b>Context</b> em vez de passar props por muitos níveis.</p>`,
        code: `import { createContext, useContext, useEffect, useState } from "react";

export function useLocalStorage(chave, inicial) {
  const [valor, setValor] = useState(() => {
    const salvo = localStorage.getItem(chave);
    return salvo ? JSON.parse(salvo) : inicial;
  });
  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(valor));
  }, [chave, valor]);
  return [valor, setValor];
}

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  return (
    <AuthContext.Provider value={{ usuario, setUsuario }}>
      {children}
    </AuthContext.Provider>
  );
}`,
        ex: [
          { t: 'choice', q: 'Qual regra dos hooks este código quebra? <code class="i">if (logado) { const [x, setX] = useState(0); }</code>', opts: ['Hooks não podem ser chamados dentro de condições', 'useState precisa de string', 'Não há problema', 'Hooks só funcionam em classes'], ans: 0 }
        ] },
      { id: 'rx-router', title: 'Rotas com React Router', text: `<p>Aplicações com várias telas usam o <b>React Router</b>: cada URL mostra um componente, sem recarregar a página. <code class="i">useParams</code> lê parâmetros e <code class="i">useNavigate</code> navega por código.</p>`,
        code: `import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";

function Detalhe() {
  const { id } = useParams();
  return <h2>Chamado #{id}</h2>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Início</Link> | <Link to="/chamados/42">Chamado 42</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h2>Painel</h2>} />
        <Route path="/chamados/:id" element={<Detalhe />} />
        <Route path="*" element={<h2>Página não encontrada</h2>} />
      </Routes>
    </BrowserRouter>
  );
}`,
        ex: [
          { t: 'choice', q: 'Por que usar <code class="i">&lt;Link to="/x"&gt;</code> em vez de <code class="i">&lt;a href="/x"&gt;</code>?', opts: ['Link troca a tela sem recarregar a página inteira', 'a não funciona em React', 'Link é mais bonito', 'Link faz requisição ao servidor'], ans: 0 }
        ] }
    ] }
  ],
  snippets: [
    { t: 'Componente de busca', c: `function Busca({ onBuscar }) {
  const [texto, setTexto] = useState("");
  return (
    <input
      value={texto}
      onChange={(e) => {
        setTexto(e.target.value);
        onBuscar(e.target.value);
      }}
      placeholder="Buscar..."
    />
  );
}` }
  ]
};

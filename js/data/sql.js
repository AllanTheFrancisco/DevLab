(function () {
  function tbl(cols, rows) { return '<table class="t" style="width:auto;margin:6px 0"><tr>' + cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (v) { return '<td class="mono">' + v + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  var CLI = tbl(['id', 'nome', 'cidade', 'plano_mb', 'mensalidade'], [[1, 'Ana', 'Londrina', 500, 99.9], [2, 'Bruno', 'Maringá', 300, 79.9], [3, 'Carla', 'Londrina', 1000, 149.9], [4, 'Davi', 'Cambé', 300, 79.9]]);
  var CH = tbl(['id', 'cliente_id', 'assunto', 'status'], [[10, 1, 'Sem sinal', 'aberto'], [11, 1, 'Lentidão', 'fechado'], [12, 3, 'Troca de senha', 'aberto']]);

  DL.langs.sql = {
    id: 'sql', name: 'SQL', short: 'SQL', tag: 'Banco de dados', color: '#f29111', hl: 'sql',
    desc: 'A linguagem dos bancos relacionais (MySQL, PostgreSQL). Essencial para Laravel, relatórios e diagnóstico.',
    intro: 'SQL é declarativo: você descreve O QUE quer, e o banco decide COMO buscar. Os exemplos usam as tabelas <b>clientes</b> e <b>chamados</b> de um provedor.',
    modules: [
      { title: 'Consultas', desc: 'SELECT, WHERE e ordenação', lessons: [
        { id: 'sql-select', title: 'SELECT e WHERE', text: `<p><code class="i">SELECT</code> escolhe as colunas, <code class="i">FROM</code> a tabela e <code class="i">WHERE</code> filtra as linhas. Combine condições com <code class="i">AND</code>/<code class="i">OR</code>, use <code class="i">IN</code> para listas, <code class="i">BETWEEN</code> para faixas e <code class="i">LIKE</code> com <code class="i">%</code> para buscar texto.</p><p>Tabela usada nos exercícios:</p>` + CLI,
          code: `SELECT nome, cidade, plano_mb
FROM clientes
WHERE cidade = 'Londrina'
  AND plano_mb >= 500;

SELECT * FROM clientes WHERE cidade IN ('Cambé', 'Maringá');
SELECT nome FROM clientes WHERE nome LIKE 'C%';
SELECT nome FROM clientes WHERE mensalidade BETWEEN 70 AND 100;`,
          ex: [
            { t: 'output', q: 'Quantas linhas esta consulta retorna?' + CLI, code: `SELECT nome FROM clientes WHERE plano_mb = 300 OR cidade = 'Londrina';`, opts: ['4', '2', '3', '1'], ans: 0, exp: 'Bruno e Davi têm 300 MB; Ana e Carla são de Londrina. OR aceita qualquer uma das condições: 4 linhas.' },
            { t: 'fill', q: 'Clientes cujo nome termina com "a".', code: `SELECT nome FROM clientes WHERE nome ___ '%a';`, ans: [['LIKE', 'like']] }
          ] },
        { id: 'sql-order', title: 'ORDER BY, LIMIT e DISTINCT', text: `<p><code class="i">ORDER BY coluna DESC</code> ordena (ASC é o padrão), <code class="i">LIMIT</code> limita a quantidade e <code class="i">DISTINCT</code> remove repetidos.</p>`,
          code: `SELECT nome, mensalidade
FROM clientes
ORDER BY mensalidade DESC, nome
LIMIT 3;

SELECT DISTINCT cidade FROM clientes ORDER BY cidade;`,
          ex: [
            { t: 'output', q: 'Qual nome aparece primeiro?' + CLI, code: `SELECT nome FROM clientes ORDER BY mensalidade, nome DESC LIMIT 1;`, opts: ['Davi', 'Bruno', 'Ana', 'Carla'], ans: 0, exp: 'Menor mensalidade é 79.9 (Bruno e Davi). O desempate é nome DESC, então Davi vem antes de Bruno.' },
            { t: 'output', q: 'Quantas linhas?' + CLI, code: `SELECT DISTINCT cidade FROM clientes;`, opts: ['3', '4', '2', '1'], ans: 0 }
          ] }
      ] },
      { title: 'Agregações', desc: 'COUNT, SUM, AVG e GROUP BY', lessons: [
        { id: 'sql-agg', title: 'GROUP BY e HAVING', text: `<p>Funções de agregação resumem várias linhas: <code class="i">COUNT</code>, <code class="i">SUM</code>, <code class="i">AVG</code>, <code class="i">MIN</code>, <code class="i">MAX</code>. <code class="i">GROUP BY</code> faz uma linha por grupo. <code class="i">WHERE</code> filtra antes de agrupar; <code class="i">HAVING</code> filtra depois.</p>`,
          code: `SELECT cidade,
       COUNT(*) AS clientes,
       SUM(mensalidade) AS receita,
       ROUND(AVG(plano_mb)) AS media_mb
FROM clientes
GROUP BY cidade
HAVING COUNT(*) >= 1
ORDER BY receita DESC;`,
          ex: [
            { t: 'output', q: 'Qual o resultado para Londrina?' + CLI, code: `SELECT cidade, COUNT(*) FROM clientes GROUP BY cidade;`, opts: ['Londrina | 2', 'Londrina | 1', 'Londrina | 4', 'Londrina | 500'], ans: 0 },
            { t: 'choice', q: 'Quero cidades com MAIS de 1 cliente. Onde vai <code class="i">COUNT(*) &gt; 1</code>?', opts: ['HAVING', 'WHERE', 'ORDER BY', 'SELECT'], ans: 0, exp: 'Condição sobre resultado agregado vai no HAVING. WHERE não enxerga COUNT.' }
          ] }
      ] },
      { title: 'Relacionamentos', desc: 'JOINs entre tabelas', lessons: [
        { id: 'sql-join', title: 'INNER e LEFT JOIN', text: `<p>Dados relacionados ficam em tabelas diferentes ligadas por chave estrangeira (<code class="i">chamados.cliente_id → clientes.id</code>).</p><ul><li><code class="i">INNER JOIN</code>: só linhas que têm par nas duas tabelas</li><li><code class="i">LEFT JOIN</code>: todas da esquerda, mesmo sem par (as colunas da direita vêm NULL)</li></ul>` + CH,
          code: `SELECT c.nome, ch.assunto, ch.status
FROM chamados ch
INNER JOIN clientes c ON c.id = ch.cliente_id
WHERE ch.status = 'aberto';

SELECT c.nome, COUNT(ch.id) AS total_chamados
FROM clientes c
LEFT JOIN chamados ch ON ch.cliente_id = c.id
GROUP BY c.id, c.nome;`,
          ex: [
            { t: 'output', q: 'Quantas linhas retorna? (clientes 1–4, chamados dos clientes 1 e 3)' + CH, code: `SELECT c.nome, ch.id
FROM clientes c
LEFT JOIN chamados ch ON ch.cliente_id = c.id;`, opts: ['5', '3', '4', '2'], ans: 0, exp: 'Ana aparece 2 vezes (2 chamados), Carla 1, e Bruno e Davi 1 vez cada com ch.id NULL: 5 linhas.' },
            { t: 'fill', q: 'Ligue chamados aos clientes.', code: `SELECT * FROM chamados ch
JOIN clientes c ___ c.id = ch.cliente_id;`, ans: [['ON', 'on']] }
          ] }
      ] },
      { title: 'Alterando dados', desc: 'INSERT, UPDATE, DELETE e estrutura', lessons: [
        { id: 'sql-dml', title: 'INSERT, UPDATE e DELETE', text: `<p><code class="i">INSERT</code> cria linhas, <code class="i">UPDATE</code> altera e <code class="i">DELETE</code> apaga.</p><div class="tip warn">UPDATE ou DELETE sem WHERE afeta a tabela INTEIRA. Rode antes um SELECT com o mesmo WHERE e, em produção, use transação (BEGIN … COMMIT/ROLLBACK).</div>`,
          code: `INSERT INTO clientes (nome, cidade, plano_mb, mensalidade)
VALUES ('Elisa', 'Londrina', 500, 99.90);

UPDATE clientes
SET plano_mb = 600, mensalidade = 109.90
WHERE id = 2;

BEGIN;
DELETE FROM chamados WHERE status = 'fechado';
COMMIT;`,
          ex: [
            { t: 'choice', q: 'O que faz <code class="i">UPDATE clientes SET plano_mb = 1000;</code>?', opts: ['Muda o plano de TODOS os clientes', 'Dá erro por falta de WHERE', 'Muda só o primeiro cliente', 'Nada'], ans: 0 },
            { t: 'order', q: 'Monte o reajuste de 10% para os clientes de Cambé.', lines: ['UPDATE clientes', 'SET mensalidade = mensalidade * 1.10', "WHERE cidade = 'Cambé';"] }
          ] },
        { id: 'sql-ddl', title: 'CREATE TABLE e chaves', text: `<p>Ao criar uma tabela você define colunas, tipos e regras: <b>PRIMARY KEY</b> (identificador único), <b>FOREIGN KEY</b> (referência a outra tabela), <code class="i">NOT NULL</code>, <code class="i">UNIQUE</code>, <code class="i">DEFAULT</code>. <b>Índices</b> aceleram buscas por colunas muito filtradas.</p>`,
          code: `CREATE TABLE chamados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    assunto VARCHAR(120) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'aberto',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE INDEX idx_chamados_status ON chamados (status);`,
          ex: [
            { t: 'choice', q: 'O que a FOREIGN KEY impede aqui?', opts: ['Cadastrar chamado para um cliente_id que não existe', 'Ter dois chamados com o mesmo assunto', 'Apagar a tabela chamados', 'Status vazio'], ans: 0 },
            { t: 'fill', q: 'O e-mail não pode se repetir.', code: `email VARCHAR(150) NOT NULL ___,`, ans: [['UNIQUE', 'unique']] }
          ] }
      ] }
    ],
    snippets: [
      { t: 'Chamados atrasados (> 24h)', c: `SELECT id, assunto, criado_em
FROM chamados
WHERE status = 'aberto'
  AND criado_em < NOW() - INTERVAL 1 DAY
ORDER BY criado_em;` },
      { t: 'Top 5 clientes com mais chamados', c: `SELECT c.nome, COUNT(*) AS total
FROM chamados ch
JOIN clientes c ON c.id = ch.cliente_id
GROUP BY c.id, c.nome
ORDER BY total DESC
LIMIT 5;` }
    ]
  };
})();

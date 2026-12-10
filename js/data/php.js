DL.langs.php = {
  id: 'php', name: 'PHP', short: 'PHP', tag: 'Linguagem', color: '#8892bf', hl: 'php',
  desc: 'Linguagem do back-end web mais usada no mundo e a base do Laravel. Domine o PHP moderno antes do framework.',
  intro: 'PHP roda no servidor e gera páginas e APIs. O PHP moderno (8+) tem tipos, classes enxutas e recursos como match e arrow functions. É pré-requisito direto para o Laravel.',
  modules: [
    { title: 'Fundamentos', desc: 'Variáveis, tipos e echo', lessons: [
      { id: 'php-basico', title: 'Variáveis e echo', text: `<p>Todo código PHP fica dentro de <code class="i">&lt;?php</code>. Variáveis começam com <code class="i">$</code> e toda instrução termina com <code class="i">;</code>. A concatenação usa o <b>ponto</b> (<code class="i">.</code>), não o +.</p><p>Aspas duplas interpretam variáveis; aspas simples não.</p>`,
        code: `<?php
$nome = "Ana";
$idade = 28;
$ativo = true;

echo "Olá, $nome!\\n";
echo 'Texto literal: $nome' . "\\n";
echo "Idade: " . $idade . "\\n";
echo "Ano que vem: {$idade}+1 não soma, mas " . ($idade + 1) . " sim\\n";
var_dump($ativo);`,
        ex: [
          { t: 'output', code: `<?php
$x = "5";
$y = 3;
echo $x . $y;`, opts: ['53', '8', '5 3', 'Erro'], ans: 0, exp: 'O ponto concatena textos. Para somar, use +.' },
          { t: 'output', code: `<?php
$nome = "Bia";
echo 'Oi, $nome';`, opts: ['Oi, $nome', 'Oi, Bia', 'Oi,', 'Erro'], ans: 0, exp: 'Aspas simples não interpretam variáveis.' },
          { t: 'fill', q: 'Complete a instrução.', code: `<?php
___cidade = "Londrina"___
echo $cidade;`, ans: ['$', ';'] }
        ] },
      { id: 'php-tipos', title: 'Tipos e strict_types', text: `<p>PHP converte tipos automaticamente, o que pode esconder bugs. Em projetos modernos use <code class="i">declare(strict_types=1);</code> e declare tipos nos parâmetros e retornos.</p><p>Comparação: <code class="i">==</code> converte tipos, <code class="i">===</code> compara valor e tipo. O <code class="i">??</code> devolve um padrão quando o valor é null.</p>`,
        code: `<?php
declare(strict_types=1);

$preco = 19.9;
$quantidade = (int) "3";
$total = $preco * $quantidade;

echo gettype($quantidade) . PHP_EOL;
echo number_format($total, 2, ',', '.') . PHP_EOL;

$telefone = null;
echo $telefone ?? "não informado";
var_dump("1" == 1, "1" === 1);`,
        ex: [
          { t: 'output', code: `<?php
var_dump(0 == "a", "1" === 1);`, opts: ['bool(false) bool(false)', 'bool(true) bool(false)', 'bool(true) bool(true)', 'bool(false) bool(true)'], ans: 0, exp: 'No PHP 8, 0 == "a" é false (antes do 8 era true!). "1" === 1 é false porque os tipos diferem.' },
          { t: 'fill', q: 'Use um valor padrão se $_GET["page"] não existir.', code: `<?php
$pagina = $_GET["page"] ___ 1;`, ans: ['??'] }
        ] }
    ] },
    { title: 'Controle de fluxo', desc: 'if, match e laços', lessons: [
      { id: 'php-if', title: 'if, elseif e match', text: `<p>O <code class="i">if/elseif/else</code> funciona como em outras linguagens. O <b>match</b> (PHP 8) é um switch moderno: compara com <code class="i">===</code>, devolve um valor e não precisa de break.</p>`,
        code: `<?php
$status = 404;

if ($status >= 200 && $status < 300) {
    $tipo = "sucesso";
} elseif ($status >= 400 && $status < 500) {
    $tipo = "erro do cliente";
} else {
    $tipo = "outro";
}

$mensagem = match ($status) {
    200 => "OK",
    404 => "Não encontrado",
    500, 503 => "Erro no servidor",
    default => "Desconhecido",
};

echo "$tipo: $mensagem";`,
        ex: [
          { t: 'output', code: `<?php
$p = "alta";
echo match ($p) {
    "baixa" => 72,
    "media" => 24,
    "alta" => 4,
};`, opts: ['4', '72', 'alta', 'Erro'], ans: 0 },
          { t: 'choice', q: 'O que acontece se nenhum braço do <code class="i">match</code> casar e não houver default?', opts: ['Lança UnhandledMatchError', 'Retorna null', 'Retorna false', 'Executa o primeiro braço'], ans: 0 }
        ] },
      { id: 'php-loops', title: 'for, while e foreach', text: `<p><code class="i">foreach</code> é o laço mais usado em PHP: percorre arrays, com acesso a chave e valor via <code class="i">$chave =&gt; $valor</code>.</p>`,
        code: `<?php
for ($i = 1; $i <= 3; $i++) {
    echo "Volta $i\\n";
}

$planos = ["Básico" => 100, "Plus" => 300, "Turbo" => 600];
foreach ($planos as $nome => $mega) {
    echo "$nome: {$mega}MB\\n";
}

$n = 10;
while ($n > 0) {
    $n -= 3;
}
echo $n;`,
        ex: [
          { t: 'output', code: `<?php
$total = 0;
foreach ([5, 10, 15] as $v) {
    if ($v > 5) $total += $v;
}
echo $total;`, opts: ['25', '30', '15', '10'], ans: 0 },
          { t: 'fill', q: 'Percorra chave e valor.', code: `<?php
foreach ($clientes as $id ___ $cliente) {
    echo "$id: {$cliente['nome']}";
}`, ans: ['=>'] }
        ] }
    ] },
    { title: 'Arrays e funções', desc: 'Arrays associativos e funções tipadas', lessons: [
      { id: 'php-arrays', title: 'Arrays', text: `<p>Em PHP o array faz o papel de lista e de dicionário. Funções úteis: <code class="i">count</code>, <code class="i">in_array</code>, <code class="i">array_keys</code>, <code class="i">array_map</code>, <code class="i">array_filter</code>, <code class="i">sort</code>, <code class="i">implode</code>, <code class="i">explode</code>.</p>`,
        code: `<?php
$hosts = ["8.8.8.8", "1.1.1.1"];
$hosts[] = "9.9.9.9";
echo count($hosts) . PHP_EOL;

$cliente = ["nome" => "Carlos", "plano" => "500MB"];
$cliente["cidade"] = "Londrina";

$numeros = [1, 2, 3, 4, 5, 6];
$pares = array_filter($numeros, fn($n) => $n % 2 === 0);
$dobros = array_map(fn($n) => $n * 2, $numeros);

echo implode(", ", $pares) . PHP_EOL;
echo implode(", ", array_keys($cliente));`,
        ex: [
          { t: 'output', code: `<?php
$a = [3, 1, 2];
sort($a);
echo implode("-", $a);`, opts: ['1-2-3', '3-1-2', '3-2-1', '1,2,3'], ans: 0 },
          { t: 'output', code: `<?php
echo count(explode(".", "192.168.0.1"));`, opts: ['4', '3', '11', '1'], ans: 0 },
          { t: 'fill', q: 'Adicione um item ao final do array.', code: `<?php
$setores = ["Suporte"];
$setores___ = "Financeiro";`, ans: ['[]'] }
        ] },
      { id: 'php-funcoes', title: 'Funções tipadas e closures', text: `<p>Declare tipos de parâmetros e de retorno: <code class="i">function media(array $notas): float</code>. Tipos com <code class="i">?</code> aceitam null. <b>Arrow functions</b> <code class="i">fn($x) =&gt; $x * 2</code> capturam variáveis de fora automaticamente; closures normais precisam de <code class="i">use</code>.</p>`,
        code: `<?php
declare(strict_types=1);

function media(array $notas): float
{
    if (count($notas) === 0) {
        return 0;
    }
    return array_sum($notas) / count($notas);
}

function situacao(float $media, float $minimo = 7): string
{
    return $media >= $minimo ? "Aprovado" : "Reprovado";
}

$taxa = 1.1;
$reajustar = fn(float $valor): float => $valor * $taxa;

echo situacao(media([8, 6, 9])) . PHP_EOL;
echo $reajustar(100);`,
        ex: [
          { t: 'order', q: 'Função que retorna o nome do plano pela velocidade.', lines: ['function nomePlano(int $mega): string', '{', '    if ($mega >= 500) {', '        return "Turbo";', '    }', '    return "Básico";', '}'] },
          { t: 'fill', q: 'Declare o tipo de retorno como texto.', code: `<?php
function saudacao(string $nome)___ string
{
    return "Olá, $nome";
}`, ans: [':'] }
        ] },
      { id: 'php-strings', title: 'Strings', text: `<p>Funções de texto mais comuns: <code class="i">strlen</code>, <code class="i">strtoupper</code>, <code class="i">str_contains</code>, <code class="i">str_starts_with</code>, <code class="i">trim</code>, <code class="i">str_replace</code>, <code class="i">sprintf</code>, <code class="i">substr</code>.</p>`,
        code: `<?php
$log = "  ERRO: host 10.0.0.1 sem resposta  ";
$linha = trim($log);

if (str_contains($linha, "ERRO")) {
    echo strtoupper($linha) . PHP_EOL;
}

echo str_replace("10.0.0.1", "gateway", $linha) . PHP_EOL;
echo sprintf("%s tem %d caracteres", "redes", strlen("redes"));`,
        ex: [
          { t: 'output', code: `<?php
echo substr("NetLab", 0, 3);`, opts: ['Net', 'Lab', 'NetL', 'N'], ans: 0 },
          { t: 'output', code: `<?php
echo sprintf("%05.1f", 3.14159);`, opts: ['003.1', '3.14', '00003', '3.1'], ans: 0, exp: '%05.1f: largura mínima 5, completando com zeros, 1 casa decimal → "003.1".' }
        ] }
    ] },
    { title: 'Orientação a objetos', desc: 'Classes, interfaces e namespaces', lessons: [
      { id: 'php-poo', title: 'Classes modernas', text: `<p>No PHP 8 você pode declarar as propriedades direto no construtor (<b>constructor promotion</b>). Visibilidade: <code class="i">public</code>, <code class="i">protected</code>, <code class="i">private</code>. Acesse membros com <code class="i">-&gt;</code> e estáticos com <code class="i">::</code>.</p>`,
        code: `<?php
declare(strict_types=1);

interface Notificador
{
    public function enviar(string $mensagem): void;
}

class Chamado
{
    public function __construct(
        public readonly int $id,
        public string $assunto,
        private string $status = "aberto",
    ) {}

    public function fechar(): void
    {
        $this->status = "fechado";
    }

    public function status(): string
    {
        return $this->status;
    }
}

$c = new Chamado(1, "Sem internet");
$c->fechar();
echo "#{$c->id} {$c->assunto}: " . $c->status();`,
        ex: [
          { t: 'choice', q: 'O que acontece em <code class="i">$c-&gt;status = "x";</code> se a propriedade for <code class="i">private</code>?', opts: ['Erro: não pode acessar propriedade privada', 'Funciona normalmente', 'Cria uma nova propriedade pública', 'É ignorado em silêncio'], ans: 0 },
          { t: 'fill', q: 'Chame o método do objeto.', code: `<?php
$chamado = new Chamado(2, "Lentidão");
$chamado___fechar();`, ans: ['->'] }
        ] },
      { id: 'php-ns', title: 'Namespaces e Composer', text: `<p><b>Namespaces</b> organizam classes como pastas (<code class="i">App\\Models\\Cliente</code>). O <b>Composer</b> é o gerenciador de pacotes do PHP: instala bibliotecas e faz o <b>autoload</b> (carrega as classes sozinho, seguindo o padrão PSR-4). O Laravel é todo baseado nisso.</p>`,
        code: `<?php
// src/Rede/Calculadora.php
namespace App\\Rede;

class Calculadora
{
    public static function hosts(int $prefixo): int
    {
        return max(0, 2 ** (32 - $prefixo) - 2);
    }
}

// index.php
require __DIR__ . '/vendor/autoload.php';

use App\\Rede\\Calculadora;

echo Calculadora::hosts(24);`,
        after: `<div class="tip">No terminal: <code class="i">composer init</code>, depois configure <code class="i">"autoload": {"psr-4": {"App\\\\": "src/"}}</code> no composer.json e rode <code class="i">composer dump-autoload</code>.</div>`,
        ex: [
          { t: 'output', code: `<?php
echo Calculadora::hosts(30);`, opts: ['2', '4', '30', '0'], ans: 0, exp: '2^(32-30) - 2 = 4 - 2 = 2 hosts.' },
          { t: 'fill', q: 'Importe a classe pelo namespace.', code: `<?php
___ App\\Models\\Cliente;`, ans: ['use'] }
        ] }
    ] },
    { title: 'Erros e banco de dados', desc: 'Exceções e PDO', lessons: [
      { id: 'php-erros', title: 'Exceções', text: `<p>Lance erros com <code class="i">throw new Exception("...")</code> e trate com <code class="i">try/catch/finally</code>. Crie suas próprias exceções estendendo <code class="i">Exception</code> para tratar casos específicos.</p>`,
        code: `<?php
class SaldoInsuficiente extends Exception {}

function sacar(float $saldo, float $valor): float
{
    if ($valor > $saldo) {
        throw new SaldoInsuficiente("Saldo insuficiente");
    }
    return $saldo - $valor;
}

try {
    echo sacar(100, 150);
} catch (SaldoInsuficiente $e) {
    echo "Erro: " . $e->getMessage();
} finally {
    echo PHP_EOL . "Operação finalizada";
}`,
        ex: [
          { t: 'output', code: `<?php
try {
    throw new Exception("falhou");
    echo "A";
} catch (Exception $e) {
    echo "B";
}
echo "C";`, opts: ['BC', 'ABC', 'AC', 'B'], ans: 0 }
        ] },
      { id: 'php-pdo', title: 'Banco de dados com PDO', text: `<p>O <b>PDO</b> conecta o PHP a bancos como MySQL e PostgreSQL. Use sempre <b>prepared statements</b> (<code class="i">prepare</code> + parâmetros) para evitar <b>SQL injection</b>. Nunca concatene dados do usuário dentro do SQL.</p>`,
        code: `<?php
$pdo = new PDO("mysql:host=localhost;dbname=suporte", "usuario", "senha", [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
]);

$stmt = $pdo->prepare("SELECT id, assunto FROM chamados WHERE status = :status");
$stmt->execute(["status" => "aberto"]);

foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $linha) {
    echo "#{$linha['id']} {$linha['assunto']}" . PHP_EOL;
}`,
        ex: [
          { t: 'choice', q: 'Qual linha é vulnerável a SQL injection?', keep: true, opts: ['$pdo->query("SELECT * FROM users WHERE email = \'$email\'")', '$pdo->prepare("SELECT * FROM users WHERE email = ?")', '$stmt->execute([$email])', '$stmt->fetch()'], ans: 0, exp: 'Interpolar a variável direto no SQL permite que o usuário injete comandos. Use prepare + parâmetros.' }
        ] }
    ] }
  ],
  snippets: [
    { t: 'Resposta JSON simples', c: `<?php
header("Content-Type: application/json");
$dados = ["status" => "ok", "hora" => date("H:i:s")];
echo json_encode($dados);` },
    { t: 'Validar e-mail', c: `<?php
$email = $_POST["email"] ?? "";
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    exit("E-mail inválido");
}` }
  ]
};

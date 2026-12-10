DL.langs.laravel = {
  id: 'laravel', name: 'Laravel', short: 'Lv', tag: 'Framework PHP', color: '#ff6b5e', hl: 'laravel',
  desc: 'Framework PHP usado pelo time: rotas, controllers, Eloquent, migrations, validação, API e testes.',
  intro: 'Laravel organiza uma aplicação PHP no padrão MVC e entrega pronto o que todo sistema precisa: rotas, banco (Eloquent), validação, autenticação, filas e testes. Faça antes a trilha de PHP (pelo menos até Orientação a objetos).',
  modules: [
    { title: 'Primeiros passos', desc: 'Instalação, estrutura e Artisan', lessons: [
      { id: 'lv-intro', title: 'Estrutura e Artisan', text: `<p>O <b>Artisan</b> é a linha de comando do Laravel: cria arquivos, roda migrations, sobe o servidor e muito mais. Pastas que você mais vai usar:</p><ul><li><code class="i">routes/</code> rotas (web.php e api.php)</li><li><code class="i">app/Http/Controllers</code> controllers</li><li><code class="i">app/Models</code> models do Eloquent</li><li><code class="i">database/migrations</code> estrutura do banco</li><li><code class="i">resources/views</code> templates Blade</li><li><code class="i">.env</code> configurações (banco, e-mail): nunca vai para o Git</li></ul><p>Fluxo de uma requisição: <b>rota → controller → model → view/JSON</b>.</p>`,
        code: `composer create-project laravel/laravel suporte
cd suporte
php artisan serve

php artisan make:model Chamado -mcr
php artisan migrate
php artisan route:list
php artisan tinker`,
        ex: [
          { t: 'choice', q: 'O que o <code class="i">-mcr</code> faz em <code class="i">php artisan make:model Chamado -mcr</code>?', opts: ['Cria o model, a migration e um controller resource', 'Cria model, cache e rotas', 'Migra, compila e reinicia', 'Cria model com relacionamentos'], ans: 0 },
          { t: 'choice', q: 'Onde ficam a senha do banco e outras configurações sensíveis?', opts: ['No arquivo .env', 'Em routes/web.php', 'Em config/app.php, direto no código', 'No composer.json'], ans: 0 }
        ] }
    ] },
    { title: 'Rotas e controllers', desc: 'Receber requisições e responder', lessons: [
      { id: 'lv-rotas', title: 'Rotas', text: `<p>Rotas ligam uma URL + verbo HTTP a uma ação. Parâmetros vão entre chaves. Dê nomes às rotas para gerar links com <code class="i">route('nome')</code>. <code class="i">Route::resource</code> cria as 7 rotas de CRUD de uma vez.</p>`,
        code: `<?php
use App\\Http\\Controllers\\ChamadoController;
use Illuminate\\Support\\Facades\\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/status/{host}', function (string $host) {
    return "Verificando $host";
})->name('status.host');

Route::middleware('auth')->group(function () {
    Route::resource('chamados', ChamadoController::class);
});`,
        ex: [
          { t: 'choice', q: 'Qual verbo HTTP e URL o <code class="i">Route::resource("chamados", ...)</code> usa para SALVAR um novo chamado (método store)?', opts: ['POST /chamados', 'GET /chamados/create', 'PUT /chamados', 'POST /chamados/store'], ans: 0 },
          { t: 'fill', q: 'Rota GET com parâmetro id.', code: `<?php
Route::get('/clientes/___', [ClienteController::class, 'show']);`, ans: [['{id}', '{cliente}']] }
        ] },
      { id: 'lv-controllers', title: 'Controllers', text: `<p>Controllers agrupam as ações de um recurso. Um <b>resource controller</b> tem: <code class="i">index</code> (listar), <code class="i">create</code> (formulário), <code class="i">store</code> (salvar), <code class="i">show</code> (detalhar), <code class="i">edit</code>, <code class="i">update</code> e <code class="i">destroy</code>.</p><p>Com <b>route model binding</b>, o Laravel busca o registro pelo id da URL e entrega o objeto pronto.</p>`,
        code: `<?php
namespace App\\Http\\Controllers;

use App\\Models\\Chamado;
use Illuminate\\Http\\Request;

class ChamadoController extends Controller
{
    public function index()
    {
        $chamados = Chamado::latest()->paginate(15);
        return view('chamados.index', compact('chamados'));
    }

    public function show(Chamado $chamado)
    {
        return view('chamados.show', ['chamado' => $chamado]);
    }

    public function destroy(Chamado $chamado)
    {
        $chamado->delete();
        return redirect()->route('chamados.index')->with('ok', 'Excluído!');
    }
}`,
        ex: [
          { t: 'choice', q: 'Em <code class="i">show(Chamado $chamado)</code>, o que acontece se o id da URL não existir?', opts: ['O Laravel responde 404 automaticamente', '$chamado vem null', 'Erro 500', 'Cria um chamado vazio'], ans: 0 },
          { t: 'order', q: 'Monte o método index que lista clientes ativos.', lines: ['public function index()', '{', "    $clientes = Cliente::where('ativo', true)->get();", "    return view('clientes.index', compact('clientes'));", '}'] }
        ] }
    ] },
    { title: 'Views com Blade', desc: 'Templates, layouts e componentes', lessons: [
      { id: 'lv-blade', title: 'Blade', text: `<p>Blade é o motor de templates. <code class="i">{{ $variavel }}</code> imprime já escapando HTML (seguro contra XSS). Diretivas: <code class="i">@if</code>, <code class="i">@foreach</code>, <code class="i">@forelse</code>, <code class="i">@csrf</code>. Layouts com <code class="i">@extends</code> / <code class="i">@section</code> ou componentes <code class="i">&lt;x-layout&gt;</code>.</p>`,
        code: `@extends('layouts.app')

@section('content')
    <h1>Chamados</h1>

    @if (session('ok'))
        <div class="alerta">{{ session('ok') }}</div>
    @endif

    @forelse ($chamados as $chamado)
        <a href="{{ route('chamados.show', $chamado) }}">
            #{{ $chamado->id }} - {{ $chamado->assunto }}
        </a>
    @empty
        <p>Nenhum chamado aberto.</p>
    @endforelse

    {{ $chamados->links() }}
@endsection`,
        ex: [
          { t: 'choice', q: 'Todo formulário POST no Blade precisa de qual diretiva para não dar erro 419?', opts: ['@csrf', '@method', '@auth', '@post'], ans: 0 },
          { t: 'fill', q: 'Percorra os clientes.', code: `___ ($clientes as $cliente)
    <li>{{ $cliente->nome }}</li>
@endforeach`, ans: ['@foreach'] }
        ] }
    ] },
    { title: 'Banco de dados', desc: 'Migrations, Eloquent e relacionamentos', lessons: [
      { id: 'lv-migrations', title: 'Migrations', text: `<p>Migration é o "controle de versão" do banco: cada arquivo cria ou altera tabelas, e todo o time roda <code class="i">php artisan migrate</code> para ficar igual. <code class="i">migrate:rollback</code> desfaz a última leva.</p>`,
        code: `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('chamados', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cliente_id')->constrained();
            $table->string('assunto');
            $table->text('descricao')->nullable();
            $table->enum('prioridade', ['baixa', 'media', 'alta'])->default('media');
            $table->string('status')->default('aberto')->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('chamados');
    }
};`,
        ex: [
          { t: 'choice', q: 'O que <code class="i">$table-&gt;timestamps()</code> cria?', opts: ['As colunas created_at e updated_at', 'Uma coluna timestamp chamada timestamps', 'Um índice por data', 'Um log de alterações'], ans: 0 },
          { t: 'fill', q: 'Coluna que aceita valor nulo.', code: `$table->string('telefone')->___();`, ans: ['nullable'] }
        ] },
      { id: 'lv-eloquent', title: 'Eloquent', text: `<p>Eloquent é o ORM: cada tabela vira um Model e cada linha um objeto. Consulte com métodos encadeados (<code class="i">where</code>, <code class="i">orderBy</code>, <code class="i">get</code>, <code class="i">first</code>, <code class="i">find</code>) sem escrever SQL. Proteja a atribuição em massa com <code class="i">$fillable</code>.</p>`,
        code: `<?php
namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Chamado extends Model
{
    protected $fillable = ['cliente_id', 'assunto', 'descricao', 'prioridade', 'status'];
}

// Usando:
$abertos = Chamado::where('status', 'aberto')
    ->where('prioridade', 'alta')
    ->orderBy('created_at')
    ->get();

$novo = Chamado::create(['cliente_id' => 1, 'assunto' => 'Sem sinal']);
$novo->update(['status' => 'em_atendimento']);
$total = Chamado::where('status', 'aberto')->count();`,
        ex: [
          { t: 'choice', q: 'Qual a diferença entre <code class="i">first()</code> e <code class="i">get()</code>?', opts: ['first() devolve um model (ou null); get() devolve uma Collection', 'São iguais', 'first() é mais lento', 'get() devolve só o id'], ans: 0 },
          { t: 'fill', q: 'Busque o cliente pelo id ou responda 404.', code: `$cliente = Cliente::___($id);`, ans: ['findOrFail'] },
          { t: 'choice', q: 'Sem <code class="i">$fillable</code>, o que acontece em <code class="i">Chamado::create($request-&gt;all())</code>?', opts: ['MassAssignmentException: os campos precisam ser liberados', 'Salva todos os campos normalmente', 'Salva só o id', 'Cria a tabela'], ans: 0 }
        ] },
      { id: 'lv-relacoes', title: 'Relacionamentos', text: `<p>Declare relações como métodos no model: <code class="i">hasMany</code> (um cliente tem muitos chamados), <code class="i">belongsTo</code> (o chamado pertence a um cliente), <code class="i">belongsToMany</code> (muitos para muitos).</p><div class="tip warn">Problema N+1: listar 100 chamados e acessar <code class="i">$c-&gt;cliente</code> em cada um gera 101 consultas. Use <code class="i">with('cliente')</code> (eager loading) para fazer só 2.</div>`,
        code: `<?php
class Cliente extends Model
{
    public function chamados()
    {
        return $this->hasMany(Chamado::class);
    }
}

class Chamado extends Model
{
    public function cliente()
    {
        return $this->belongsTo(Cliente::class);
    }
}

$chamados = Chamado::with('cliente')->latest()->get();
foreach ($chamados as $c) {
    echo $c->cliente->nome . ': ' . $c->assunto;
}

$cliente = Cliente::find(1);
$cliente->chamados()->create(['assunto' => 'Troca de senha do Wi-Fi']);`,
        ex: [
          { t: 'choice', q: 'Um <b>Chamado</b> tem uma coluna <code class="i">cliente_id</code>. Qual relação vai no model Chamado?', opts: ['belongsTo(Cliente::class)', 'hasMany(Cliente::class)', 'hasOne(Cliente::class)', 'belongsToMany(Cliente::class)'], ans: 0 },
          { t: 'fill', q: 'Evite o problema N+1.', code: `$chamados = Chamado::___('cliente')->get();`, ans: ['with'] }
        ] }
    ] },
    { title: 'Validação e segurança', desc: 'Validar dados e autenticar', lessons: [
      { id: 'lv-validacao', title: 'Validação e Form Requests', text: `<p>Nunca confie no que vem do formulário. <code class="i">$request-&gt;validate([...])</code> valida e, se falhar, volta automaticamente com os erros. Para regras maiores, crie um <b>Form Request</b> (<code class="i">php artisan make:request StoreChamadoRequest</code>).</p>`,
        code: `<?php
public function store(Request $request)
{
    $dados = $request->validate([
        'cliente_id' => ['required', 'exists:clientes,id'],
        'assunto' => ['required', 'string', 'max:120'],
        'prioridade' => ['required', 'in:baixa,media,alta'],
        'email_contato' => ['nullable', 'email'],
    ]);

    $chamado = Chamado::create($dados);

    return redirect()
        ->route('chamados.show', $chamado)
        ->with('ok', 'Chamado aberto!');
}`,
        after: `<p>No Blade, mostre os erros com <code class="i">@error('assunto') {{ $message }} @enderror</code> e mantenha o valor digitado com <code class="i">old('assunto')</code>.</p>`,
        ex: [
          { t: 'choice', q: 'A regra <code class="i">exists:clientes,id</code> garante que…', opts: ['o valor existe na coluna id da tabela clientes', 'o campo não está vazio', 'a tabela clientes existe', 'o id é único'], ans: 0 },
          { t: 'fill', q: 'Assunto obrigatório com no máximo 120 caracteres.', code: `'assunto' => ['___', 'max:120'],`, ans: ['required'] }
        ] },
      { id: 'lv-auth', title: 'Autenticação e autorização', text: `<p>Use um <b>starter kit</b> (Breeze) para ter login, cadastro e recuperação de senha prontos. Proteja rotas com o middleware <code class="i">auth</code>. Para regras do tipo "só o técnico responsável pode fechar o chamado", use <b>Policies</b>.</p>`,
        code: `composer require laravel/breeze --dev
php artisan breeze:install
php artisan migrate

php artisan make:policy ChamadoPolicy --model=Chamado`,
        after: `<pre class="code">${DL.hl(`<?php
// app/Policies/ChamadoPolicy.php
public function update(User $user, Chamado $chamado): bool
{
    return $user->id === $chamado->tecnico_id || $user->is_gestor;
}

// no controller
public function update(Request $request, Chamado $chamado)
{
    $this->authorize('update', $chamado);
    // ...
}`, 'laravel')}</pre>`,
        ex: [
          { t: 'choice', q: 'Qual a diferença entre autenticação e autorização?', opts: ['Autenticação = quem é você; autorização = o que você pode fazer', 'São sinônimos', 'Autenticação é para API e autorização para web', 'Autorização vem antes da autenticação'], ans: 0 }
        ] }
    ] },
    { title: 'API e testes', desc: 'Endpoints JSON e testes automatizados', lessons: [
      { id: 'lv-api', title: 'API REST e Resources', text: `<p>Para o front em React consumir dados, crie rotas de API (no Laravel 11: <code class="i">php artisan install:api</code>). Retornar um model já gera JSON; com <b>API Resources</b> você controla exatamente quais campos saem. Autentique o front com <b>Sanctum</b>.</p>`,
        code: `<?php
// routes/api.php
Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('chamados', Api\\ChamadoController::class);
});

// app/Http/Resources/ChamadoResource.php
class ChamadoResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'assunto' => $this->assunto,
            'status' => $this->status,
            'cliente' => $this->cliente->nome,
            'aberto_em' => $this->created_at->format('d/m/Y H:i'),
        ];
    }
}

// no controller
return ChamadoResource::collection(Chamado::with('cliente')->paginate());`,
        ex: [
          { t: 'choice', q: 'Qual status HTTP o Laravel devolve quando a validação falha numa requisição JSON?', opts: ['422 Unprocessable Content', '400 Bad Request', '500 Internal Server Error', '404 Not Found'], ans: 0 },
          { t: 'choice', q: '<code class="i">Route::apiResource</code> cria as rotas do resource <b>sem</b> quais métodos?', opts: ['create e edit (formulários HTML)', 'store e update', 'index e show', 'destroy'], ans: 0 }
        ] },
      { id: 'lv-testes', title: 'Testes automatizados', text: `<p>Testes garantem que uma mudança não quebre o que já funcionava. Os <b>feature tests</b> simulam requisições HTTP. <b>Factories</b> geram dados falsos e <code class="i">RefreshDatabase</code> limpa o banco a cada teste. Rode com <code class="i">php artisan test</code>.</p>`,
        code: `<?php
use App\\Models\\Chamado;
use App\\Models\\User;

uses(Illuminate\\Foundation\\Testing\\RefreshDatabase::class);

test('técnico consegue fechar chamado', function () {
    $user = User::factory()->create();
    $chamado = Chamado::factory()->create(['tecnico_id' => $user->id]);

    $this->actingAs($user)
        ->patch("/chamados/{$chamado->id}", ['status' => 'fechado'])
        ->assertRedirect();

    expect($chamado->fresh()->status)->toBe('fechado');
});

test('visitante não acessa chamados', function () {
    $this->get('/chamados')->assertRedirect('/login');
});`,
        ex: [
          { t: 'choice', q: 'Para que serve uma Factory?', opts: ['Gerar registros de teste com dados falsos', 'Criar tabelas', 'Fabricar controllers', 'Fazer deploy'], ans: 0 },
          { t: 'fill', q: 'Execute a requisição como um usuário logado.', code: `$this->___($user)->get('/dashboard')->assertOk();`, ans: ['actingAs'] }
        ] }
    ] }
  ],
  snippets: [
    { t: 'Scope local no model', c: `<?php
public function scopeAtrasados($query)
{
    return $query->where('status', 'aberto')
        ->where('created_at', '<', now()->subDay());
}

// uso: Chamado::atrasados()->count();` },
    { t: 'Job em fila', c: `<?php
class EnviarAlerta implements ShouldQueue
{
    use Dispatchable, Queueable;

    public function __construct(public Chamado $chamado) {}

    public function handle(): void
    {
        Notification::route('mail', 'noc@empresa.com')
            ->notify(new ChamadoAtrasado($this->chamado));
    }
}` }
  ]
};

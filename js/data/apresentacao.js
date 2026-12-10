DL.langs.apresentacao = {
  id: 'apresentacao', name: 'Apresentação', short: '▶', tag: 'Soft skill', color: '#c792ea', hl: 'text',
  desc: 'Apresentar projetos e demos, explicar código, escrever README e PR e se comunicar bem no time.',
  intro: 'Código bom que ninguém entende vira código que ninguém usa. Esta trilha treina a comunicação técnica: apresentar um projeto, fazer uma demo, explicar decisões e documentar. Os "códigos" para digitar são modelos que você vai reaproveitar.',
  modules: [
    { title: 'Estrutura', desc: 'Como montar uma apresentação técnica', lessons: [
      { id: 'ap-estrutura', title: 'O roteiro que funciona', text: `<p>Uma apresentação técnica boa segue a ordem que o público precisa para entender:</p><ul><li><b>1. Problema:</b> qual dor existe e quem sofre com ela (com números, se possível)</li><li><b>2. Solução:</b> o que você construiu, em uma frase</li><li><b>3. Demo:</b> mostre funcionando, no caminho principal</li><li><b>4. Como funciona:</b> arquitetura em alto nível e decisões importantes</li><li><b>5. Resultado e próximos passos:</b> o que melhorou e o que falta</li></ul><div class="tip">Regra de ouro: comece pelo PORQUÊ, não pelo código. Ninguém se importa com a tabela do banco antes de entender o problema.</div>`,
        code: `# Roteiro - Sistema de chamados

## Problema (1 min)
- Chamados controlados em planilha, sem SLA
- 30% dos chamados de prioridade alta estouravam o prazo

## Solução (30 s)
- Sistema web com SLA automático e alerta ao gestor

## Demo (3 min)
1. Abrir chamado como atendente
2. Ver o SLA contando no painel
3. Técnico encerra; gestor vê o relatório

## Como funciona (2 min)
- Laravel + MySQL, front em React, alertas por fila

## Próximos passos (30 s)
- Integração com o WhatsApp do suporte`,
        ex: [
          { t: 'order', q: 'Coloque as partes da apresentação na melhor ordem.', lines: ['Problema e quem é afetado', 'Solução em uma frase', 'Demonstração funcionando', 'Arquitetura e decisões técnicas', 'Resultados e próximos passos'] },
          { t: 'choice', q: 'Você tem 5 minutos para apresentar para a gestão. O que priorizar?', opts: ['Problema, resultado e uma demo curta', 'Explicar cada classe do código', 'Mostrar o diagrama completo do banco', 'Contar todas as dificuldades do desenvolvimento'], ans: 0 }
        ] },
      { id: 'ap-pitch', title: 'Pitch de 1 minuto', text: `<p>Saber explicar seu projeto em 1 minuto ajuda em reuniões, entrevistas e no corredor. Fórmula simples:</p><p><b>Para</b> [público] <b>que</b> [problema], <b>o</b> [projeto] <b>é</b> [o que é] <b>que</b> [benefício principal]. <b>Diferente de</b> [como é hoje], <b>ele</b> [diferencial].</p>`,
        code: `Para a equipe de suporte, que perde chamados urgentes
no meio da planilha, o HelpDesk é um sistema web que
controla o SLA de cada chamado e avisa o gestor antes
do prazo estourar. Diferente da planilha atual, ele
mostra em tempo real quem está atendendo o quê e gera
relatórios por técnico automaticamente.`,
        ex: [
          { t: 'choice', q: 'Qual frase de abertura é mais forte?', opts: ['"Hoje 3 de cada 10 chamados urgentes estouram o prazo."', '"Fiz um sistema em Laravel com 14 tabelas."', '"Vou mostrar um projeto que eu fiz."', '"Desculpa, não deu tempo de terminar tudo."'], ans: 0, exp: 'Comece por um fato concreto do problema: prende a atenção e dá motivo para ouvir o resto.' }
        ] }
    ] },
    { title: 'Demonstração', desc: 'Demo ao vivo sem sustos', lessons: [
      { id: 'ap-demo', title: 'Checklist de demo', text: `<p>Demo ao vivo é onde as coisas dão errado. Prepare-se para o "efeito demonstração":</p><ul><li>Ensaie o caminho exato pelo menos 2 vezes</li><li>Use dados de exemplo realistas (nada de "teste123" e "asdf")</li><li>Aumente a fonte do editor/terminal e o zoom do navegador</li><li>Feche notificações, abas e tudo que for pessoal</li><li>Tenha um <b>plano B</b>: vídeo gravado ou prints</li><li>Narre o que está fazendo: "agora vou abrir um chamado como atendente…"</li></ul>`,
        code: `## Checklist antes da demo
- [ ] Ambiente rodando (docker compose up -d)
- [ ] Banco com dados de exemplo (php artisan db:seed)
- [ ] Usuários de teste logados em abas separadas
- [ ] Fonte do terminal 18+ e zoom do navegador 125%
- [ ] Notificações desligadas
- [ ] Vídeo da demo gravado como plano B
- [ ] Roteiro de 3 passos impresso ou na segunda tela`,
        ex: [
          { t: 'choice', q: 'No meio da demo aparece um erro inesperado. Melhor atitude?', opts: ['Explicar com calma, passar para o plano B e anotar o erro para depois', 'Tentar depurar ao vivo por 10 minutos', 'Fingir que não aconteceu', 'Encerrar a apresentação'], ans: 0 }
        ] }
    ] },
    { title: 'Explicar código', desc: 'Do geral para o específico', lessons: [
      { id: 'ap-codigo', title: 'Explicando código e arquitetura', text: `<p>Para explicar código, vá <b>do geral para o específico</b>: primeiro o fluxo (de onde vem a requisição, por onde passa, onde é salvo), depois as partes, e só então as linhas que importam.</p><ul><li>Use um diagrama simples de caixas e setas</li><li>Mostre um exemplo concreto percorrendo o fluxo</li><li>Explique o <b>porquê</b> das decisões e as alternativas descartadas</li><li>Evite ler o código linha por linha</li></ul>`,
        code: `Fluxo de abertura de chamado:

[React: FormChamado]
   | POST /api/chamados
   v
[Laravel: StoreChamadoRequest] -> valida os campos
   v
[ChamadoController@store] -> Chamado::create()
   v
[MySQL: tabela chamados]
   v
[Job EnviarAlerta] -> fila -> e-mail para o técnico

Decisão: o alerta roda em fila para a tela
não travar se o servidor de e-mail estiver lento.`,
        ex: [
          { t: 'order', q: 'Ordem recomendada para explicar uma funcionalidade a um colega novo.', lines: ['Objetivo da funcionalidade', 'Fluxo geral (diagrama)', 'Exemplo concreto passando pelo fluxo', 'Trechos de código mais importantes', 'Decisões e pontos de atenção'] }
        ] }
    ] },
    { title: 'Documentação escrita', desc: 'README, Pull Request e code review', lessons: [
      { id: 'ap-readme', title: 'README que funciona', text: `<p>O README é a porta de entrada do projeto. Um colega deve conseguir rodar o sistema só lendo ele. Seções essenciais: o que é, como rodar, como configurar, como testar e como contribuir.</p>`,
        code: `# HelpDesk

Sistema de chamados com controle de SLA para o suporte.

## Requisitos
- Docker e Docker Compose

## Como rodar
\`\`\`bash
cp .env.example .env
docker compose up -d
docker compose exec app php artisan migrate --seed
\`\`\`
Acesse http://localhost:8000 (login: admin@teste.com / senha)

## Testes
\`\`\`bash
docker compose exec app php artisan test
\`\`\`

## Estrutura
- app/Models: Chamado, Cliente, Historico
- app/Jobs: alertas de SLA`,
        ex: [
          { t: 'choice', q: 'Qual seção é indispensável em um README?', opts: ['Como instalar e rodar o projeto', 'História pessoal do autor', 'Lista de todas as funções', 'Changelog completo'], ans: 0 }
        ] },
      { id: 'ap-pr', title: 'Pull Request e code review', text: `<p>Uma boa descrição de PR responde: <b>o que</b> mudou, <b>por que</b>, <b>como testar</b> e o que merece atenção. PRs pequenos são revisados mais rápido e com mais qualidade.</p><p>No <b>code review</b>, comente sobre o código, não sobre a pessoa; seja específico e sugira alternativas. Diferencie o que é obrigatório do que é sugestão ("nit:").</p>`,
        code: `## O que muda
Adiciona alerta por e-mail quando o SLA de um chamado
de prioridade alta está a 1 hora de estourar.

## Por quê
Gestores só descobriam atrasos no relatório do dia seguinte.

## Como testar
1. php artisan db:seed --class=ChamadoAtrasadoSeeder
2. php artisan schedule:run
3. Conferir o e-mail no Mailpit (localhost:8025)

## Pontos de atenção
- Novo job em fila: rodar php artisan queue:work`,
        ex: [
          { t: 'choice', q: 'Qual comentário de review é mais útil?', opts: ['"Essa consulta roda dentro do foreach e gera N+1; dá para usar with(\'cliente\') antes do laço."', '"Isso está errado."', '"Eu faria diferente."', '"Código ruim, refaz."'], ans: 0 }
        ] }
    ] },
    { title: 'Comunicação no time', desc: 'Daily, status e pedidos de ajuda', lessons: [
      { id: 'ap-daily', title: 'Daily e pedidos de ajuda', text: `<p>Na <b>daily</b>, seja objetivo: o que fez, o que vai fazer e o que está bloqueando. Bloqueio dito cedo economiza dias.</p><p>Ao <b>pedir ajuda</b>, mostre que tentou: contexto, o que esperava, o que aconteceu (mensagem de erro exata), o que já tentou. Assim a pessoa ajuda em minutos.</p>`,
        code: `Daily:
Ontem: terminei a API de abertura de chamados.
Hoje: integro o formulário React com a API.
Bloqueio: preciso de acesso ao banco de homologação.

Pedido de ajuda:
Estou integrando o React com a API de chamados.
Esperava 201 no POST /api/chamados, mas recebo 419.
Já conferi a rota e o token do Sanctum no header.
Erro: "CSRF token mismatch". Alguém já passou por isso?`,
        ex: [
          { t: 'choice', q: 'Qual pedido de ajuda vai ser respondido mais rápido?', opts: ['Contexto + erro exato + o que já tentou', '"Não funciona, alguém ajuda?"', 'Mandar só um print do código inteiro', 'Esperar alguém perguntar na daily'], ans: 0 }
        ] }
    ] }
  ],
  snippets: []
};

DL.langs.linux = {
  id: 'linux', name: 'Linux', short: '$_', tag: 'Terminal', color: '#9be564', hl: 'bash',
  desc: 'Comandos do dia a dia no terminal: arquivos, permissões, processos, rede, logs e scripts bash.',
  intro: 'Servidores, containers e a maioria das ferramentas de desenvolvimento rodam em Linux. Dominar o terminal é o que separa "não sei onde está o erro" de "achei no log em 30 segundos".',
  modules: [
    { title: 'Navegação', desc: 'Onde estou e como me mover', lessons: [
      { id: 'lx-nav', title: 'pwd, ls e cd', text: `<p>No Linux tudo começa em <code class="i">/</code> (a raiz). <code class="i">~</code> é a sua pasta pessoal, <code class="i">.</code> a pasta atual e <code class="i">..</code> a pasta de cima.</p><ul><li><b>Caminho absoluto</b> começa com /: <code class="i">/var/www/app</code></li><li><b>Caminho relativo</b> parte de onde você está: <code class="i">../logs</code></li></ul><div class="tip">Tab completa nomes de arquivos e comandos. Use sempre: evita erro de digitação.</div>`,
        code: `pwd
ls
ls -la
ls -lh /var/log
cd /var/www
cd app/storage/logs
cd ..
cd ~
cd -`,
        ex: [
          { t: 'output', q: 'Você está em <code class="i">/var/www/app</code>. Onde fica depois de <code class="i">cd ../..</code>?', code: `cd ../..
pwd`, opts: ['/var', '/var/www', '/', '/var/www/app/../..'], ans: 0 },
          { t: 'choice', q: 'O que a opção <code class="i">-a</code> faz no <code class="i">ls -la</code>?', opts: ['Mostra também arquivos ocultos (que começam com ponto)', 'Ordena alfabeticamente', 'Mostra só pastas', 'Mostra tamanhos legíveis'], ans: 0, exp: '-l é o formato longo (permissões, dono, tamanho, data) e -a inclui os ocultos, como .env e .git.' },
          { t: 'fill', q: 'Volte para a sua pasta pessoal.', code: `cd ___`, ans: [['~', '']] }
        ] }
    ] },
    { title: 'Arquivos', desc: 'Criar, copiar, mover, ver e apagar', lessons: [
      { id: 'lx-files', title: 'Manipulando arquivos', text: `<ul><li><code class="i">mkdir -p</code> cria pastas (inclusive as intermediárias)</li><li><code class="i">touch</code> cria arquivo vazio</li><li><code class="i">cp -r</code> copia (recursivo para pastas), <code class="i">mv</code> move ou renomeia</li><li><code class="i">rm</code> apaga e <code class="i">rm -r</code> apaga pastas</li><li><code class="i">cat</code>, <code class="i">less</code>, <code class="i">head</code>, <code class="i">tail</code> mostram o conteúdo</li></ul><div class="tip warn">Não existe lixeira no terminal. Cuidado redobrado com <code class="i">rm -rf</code>, principalmente com sudo.</div>`,
        code: `mkdir -p projetos/devlab/logs
cd projetos/devlab
touch README.md
cp README.md README.bak
mv README.bak docs.md
cat docs.md
head -n 20 /var/log/syslog
tail -n 50 storage/logs/laravel.log
tail -f storage/logs/laravel.log
rm docs.md`,
        ex: [
          { t: 'choice', q: 'Qual comando acompanha um log em tempo real, mostrando as novas linhas?', opts: ['tail -f arquivo.log', 'cat arquivo.log', 'head -f arquivo.log', 'less -r arquivo.log'], ans: 0 },
          { t: 'fill', q: 'Renomeie config.old para config.yml.', code: `___ config.old config.yml`, ans: ['mv'] },
          { t: 'order', q: 'Faça backup da pasta app e depois apague o arquivo temporário.', lines: ['mkdir -p backup', 'cp -r app backup/', 'rm app/tmp.txt'] }
        ] }
    ] },
    { title: 'Permissões', desc: 'chmod, chown e sudo', lessons: [
      { id: 'lx-perm', title: 'Permissões e donos', text: `<p>Cada arquivo tem permissões para <b>dono</b>, <b>grupo</b> e <b>outros</b>: leitura (r=4), escrita (w=2) e execução (x=1). Somando: 7 = rwx, 6 = rw-, 5 = r-x, 4 = r--.</p><p>Em <code class="i">-rwxr-xr--</code>: dono rwx (7), grupo r-x (5), outros r-- (4) → <b>754</b>.</p><p><code class="i">sudo</code> executa como administrador (root).</p>`,
        code: `ls -l deploy.sh
chmod +x deploy.sh
chmod 644 .env
chmod 755 scripts/
sudo chown -R www-data:www-data storage bootstrap/cache
sudo chmod -R 775 storage
whoami
id`,
        ex: [
          { t: 'output', q: 'Qual o número equivalente a <code class="i">rw-r--r--</code>?', code: `-rw-r--r-- 1 ana ana 120 dez 10 10:00 .env`, opts: ['644', '755', '664', '444'], ans: 0, exp: 'rw- = 4+2 = 6; r-- = 4; r-- = 4 → 644.' },
          { t: 'choice', q: 'O Laravel dá "Permission denied" ao escrever em storage/logs. O que geralmente resolve?', opts: ['Dar a posse de storage ao usuário do servidor web (www-data)', 'chmod 777 no / inteiro', 'Apagar a pasta storage', 'Rodar php artisan serve como root'], ans: 0 },
          { t: 'fill', q: 'Torne o script executável.', code: `chmod ___ backup.sh`, ans: [['+x', 'u+x', '755', '744']] }
        ] }
    ] },
    { title: 'Texto e pipes', desc: 'grep, redirecionamento e encadeamento', lessons: [
      { id: 'lx-pipes', title: 'grep, | e >', text: `<p>O <b>pipe</b> <code class="i">|</code> envia a saída de um comando como entrada do próximo. É assim que se combinam ferramentas pequenas para resolver problemas grandes.</p><ul><li><code class="i">grep</code> filtra linhas (<code class="i">-i</code> ignora maiúsculas, <code class="i">-r</code> recursivo, <code class="i">-n</code> número da linha, <code class="i">-v</code> inverte)</li><li><code class="i">&gt;</code> grava num arquivo (sobrescreve) e <code class="i">&gt;&gt;</code> acrescenta</li><li><code class="i">wc -l</code> conta linhas, <code class="i">sort</code>, <code class="i">uniq -c</code>, <code class="i">cut</code>, <code class="i">awk</code></li></ul>`,
        code: `grep -i "error" storage/logs/laravel.log
grep -rn "DB_HOST" .
grep -c "Failed password" /var/log/auth.log

cat access.log | grep " 500 " | wc -l
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10

ls -la > listagem.txt
echo "deploy feito em $(date)" >> deploy.log`,
        ex: [
          { t: 'choice', q: 'O que faz <code class="i">grep -v "DEBUG" app.log</code>?', opts: ['Mostra as linhas que NÃO contêm DEBUG', 'Mostra só linhas com DEBUG', 'Conta as linhas com DEBUG', 'Apaga as linhas DEBUG'], ans: 0 },
          { t: 'choice', q: 'Diferença entre <code class="i">&gt;</code> e <code class="i">&gt;&gt;</code>?', opts: ['> sobrescreve o arquivo; >> acrescenta no final', 'São iguais', '> acrescenta; >> sobrescreve', '>> só funciona com sudo'], ans: 0 },
          { t: 'order', q: 'Os 5 IPs que mais acessaram o servidor.', lines: ["awk '{print $1}' access.log", '| sort', '| uniq -c', '| sort -rn', '| head -5'] }
        ] }
    ] },
    { title: 'Processos e serviços', desc: 'ps, kill, systemctl e logs do sistema', lessons: [
      { id: 'lx-proc', title: 'Processos e systemd', text: `<p>Cada programa rodando é um <b>processo</b> com um PID. Serviços (nginx, mysql, php-fpm) são gerenciados pelo <b>systemd</b> com <code class="i">systemctl</code>, e seus logs ficam no <code class="i">journalctl</code>.</p>`,
        code: `ps aux | grep php
top
kill 12345
kill -9 12345

sudo systemctl status nginx
sudo systemctl restart php8.3-fpm
sudo systemctl enable --now redis
journalctl -u nginx -n 100 --no-pager
journalctl -u nginx -f

df -h
free -h`,
        ex: [
          { t: 'choice', q: 'Como ver as últimas linhas de log do serviço mysql?', opts: ['journalctl -u mysql -n 50', 'systemctl log mysql', 'ps mysql', 'cat mysql'], ans: 0 },
          { t: 'choice', q: 'O que <code class="i">systemctl enable --now nginx</code> faz?', opts: ['Inicia agora e configura para iniciar no boot', 'Só inicia agora', 'Só habilita no boot', 'Reinicia o servidor'], ans: 0 },
          { t: 'choice', q: 'O servidor ficou lento e o disco pode estar cheio. Qual comando confere?', opts: ['df -h', 'free -h', 'top', 'uname -a'], ans: 0, exp: 'df mostra o espaço em disco por partição; free mostra memória RAM.' }
        ] }
    ] },
    { title: 'Rede', desc: 'Diagnóstico e acesso remoto', lessons: [
      { id: 'lx-rede', title: 'Comandos de rede e SSH', text: `<ul><li><code class="i">ip a</code> mostra interfaces e IPs; <code class="i">ip r</code> mostra as rotas</li><li><code class="i">ping</code>, <code class="i">traceroute</code>, <code class="i">dig</code> testam conectividade e DNS</li><li><code class="i">ss -tulpn</code> mostra quais portas estão escutando e qual processo</li><li><code class="i">curl -I</code> testa um endereço HTTP</li><li><code class="i">ssh</code> acessa outro servidor e <code class="i">scp</code> copia arquivos entre eles</li></ul>`,
        code: `ip a
ip r
ping -c 4 8.8.8.8
dig +short api.empresa.com.br
ss -tulpn | grep :80
curl -I https://empresa.com.br
curl -s http://localhost:8000/api/health

ssh deploy@10.0.0.5
ssh -p 2222 -i ~/.ssh/id_ed25519 deploy@servidor
scp backup.sql deploy@10.0.0.5:/home/deploy/`,
        ex: [
          { t: 'choice', q: 'A aplicação não sobe porque "a porta 8000 já está em uso". Como descobrir quem está usando?', opts: ['ss -tulpn | grep :8000', 'ping 8000', 'ip a 8000', 'dig 8000'], ans: 0 },
          { t: 'fill', q: 'Envie 4 pacotes de ping.', code: `ping ___ 4 1.1.1.1`, ans: ['-c'] }
        ] }
    ] },
    { title: 'Pacotes e scripts', desc: 'apt, variáveis, if, for e cron', lessons: [
      { id: 'lx-script', title: 'Scripts bash e cron', text: `<p>Um script bash é uma lista de comandos num arquivo que começa com <code class="i">#!/bin/bash</code>. Tem variáveis (sem espaço no =), <code class="i">if</code>, <code class="i">for</code> e funções. O <b>cron</b> agenda execuções: <code class="i">min hora dia mês dia-da-semana comando</code>.</p><div class="tip">Comece scripts com <code class="i">set -euo pipefail</code>: o script para no primeiro erro em vez de seguir quebrado.</div>`,
        code: `#!/bin/bash
set -euo pipefail

DATA=$(date +%Y-%m-%d)
DESTINO="/backup/$DATA"
mkdir -p "$DESTINO"

for banco in suporte financeiro; do
    mysqldump "$banco" > "$DESTINO/$banco.sql"
    echo "Backup de $banco concluído"
done

if [ -d /backup ] && [ "$(ls /backup | wc -l)" -gt 7 ]; then
    echo "Mais de 7 backups, revise a retenção"
fi

# crontab -e  ->  todo dia às 02:30
# 30 2 * * * /opt/scripts/backup.sh >> /var/log/backup.log 2>&1`,
        ex: [
          { t: 'output', code: `NOME="mundo"
echo "Olá, $NOME"
echo 'Olá, $NOME'`, opts: ['Olá, mundo / Olá, $NOME', 'Olá, mundo / Olá, mundo', 'Olá, $NOME / Olá, mundo', 'Erro'], ans: 0, exp: 'Como em PHP: aspas duplas expandem variáveis, aspas simples não.' },
          { t: 'choice', q: 'Quando roda a linha de cron <code class="i">0 */6 * * * /opt/check.sh</code>?', opts: ['A cada 6 horas, no minuto 0', 'Todo dia às 06:00', 'A cada 6 minutos', 'No dia 6 de cada mês'], ans: 0 },
          { t: 'choice', q: 'Por que <code class="i">NOME = "Ana"</code> (com espaços) dá erro em bash?', opts: ['O bash entende NOME como comando; atribuição não pode ter espaços', 'Porque falta o $', 'Precisa de ponto e vírgula', 'Variáveis precisam ser minúsculas'], ans: 0 }
        ] }
    ] }
  ],
  snippets: [
    { t: 'Achar arquivos grandes', c: `sudo du -ah /var | sort -rh | head -20
find /var/log -name "*.log" -size +100M` },
    { t: 'Atualizar o servidor', c: `sudo apt update
sudo apt upgrade -y
sudo apt install -y git curl unzip
sudo apt autoremove -y` }
  ]
};

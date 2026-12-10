DL.langs.docker = {
  id: 'docker', name: 'Docker', short: 'Dk', tag: 'Containers', color: '#2496ed', hl: 'docker',
  desc: 'Empacotar e rodar aplicações em containers: imagens, Dockerfile, volumes, redes e Docker Compose.',
  intro: 'Docker resolve o "na minha máquina funciona": a aplicação vai junto com tudo de que precisa (versão do PHP, Node, extensões) numa imagem, que roda igual em qualquer lugar. Recomendado depois da trilha de Linux.',
  modules: [
    { title: 'Conceitos e CLI', desc: 'Imagem, container e comandos básicos', lessons: [
      { id: 'dk-basico', title: 'Imagens e containers', text: `<p><b>Imagem</b> é o modelo (somente leitura); <b>container</b> é uma imagem em execução. Pense em classe e objeto. As imagens vêm de um <b>registry</b> como o Docker Hub.</p><ul><li><code class="i">docker run</code> cria e inicia um container (<code class="i">-d</code> em segundo plano, <code class="i">-p</code> publica porta, <code class="i">--name</code> dá nome)</li><li><code class="i">docker ps</code> lista os que estão rodando (<code class="i">-a</code> inclui parados)</li><li><code class="i">docker logs</code>, <code class="i">docker exec</code>, <code class="i">docker stop</code>, <code class="i">docker rm</code></li></ul>`,
        code: `docker run hello-world
docker run -d --name web -p 8080:80 nginx:alpine
docker ps
docker logs -f web
docker exec -it web sh
docker stop web
docker rm web
docker images
docker system prune`,
        ex: [
          { t: 'choice', q: 'Em <code class="i">-p 8080:80</code>, o que é o 8080?', opts: ['A porta na sua máquina (host)', 'A porta dentro do container', 'O id do container', 'A versão da imagem'], ans: 0, exp: 'Formato HOST:CONTAINER. Você acessa http://localhost:8080 e o tráfego vai para a porta 80 do container.' },
          { t: 'fill', q: 'Abra um terminal dentro do container "app".', code: `docker ___ -it app bash`, ans: ['exec'] },
          { t: 'choice', q: 'Qual a diferença entre <code class="i">docker stop</code> e <code class="i">docker rm</code>?', opts: ['stop para o container; rm remove o container parado', 'São iguais', 'rm para e stop apaga a imagem', 'stop apaga os volumes'], ans: 0 }
        ] }
    ] },
    { title: 'Dockerfile', desc: 'Construindo suas imagens', lessons: [
      { id: 'dk-dockerfile', title: 'Escrevendo um Dockerfile', text: `<p>O Dockerfile é a receita da imagem. Cada instrução gera uma <b>camada</b> em cache: coloque primeiro o que muda pouco (dependências) e por último o código, para o build ser rápido.</p><ul><li><code class="i">FROM</code> imagem base, <code class="i">WORKDIR</code> pasta de trabalho</li><li><code class="i">COPY</code> copia arquivos, <code class="i">RUN</code> executa no build</li><li><code class="i">EXPOSE</code> documenta a porta, <code class="i">CMD</code> é o comando ao iniciar</li></ul>`,
        code: `FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

ENV PORT=8000
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
        after: `<pre class="code">${DL.hl(`docker build -t monitor:1.0 .
docker run -d -p 8000:8000 --name monitor monitor:1.0`, 'docker')}</pre>`,
        ex: [
          { t: 'choice', q: 'Por que copiar o requirements.txt e instalar ANTES de copiar o resto do código?', opts: ['Para aproveitar o cache: mudar o código não reinstala as dependências', 'Porque o Docker exige essa ordem', 'Para a imagem ficar mais segura', 'Não faz diferença'], ans: 0 },
          { t: 'choice', q: 'Diferença entre <code class="i">RUN</code> e <code class="i">CMD</code>?', opts: ['RUN executa durante o build; CMD é o que roda quando o container inicia', 'São sinônimos', 'CMD roda no build', 'RUN só aceita um comando'], ans: 0 },
          { t: 'order', q: 'Monte o Dockerfile de uma API Node.', lines: ['FROM node:20-alpine', 'WORKDIR /app', 'COPY package*.json ./', 'RUN npm ci', 'COPY . .', 'CMD ["node", "server.js"]'] }
        ] },
      { id: 'dk-multi', title: 'Multi-stage: React em produção', text: `<p>No <b>multi-stage build</b> você usa uma imagem grande para compilar e copia só o resultado para uma imagem pequena. Exemplo clássico: compilar o React com Node e servir os arquivos estáticos com Nginx. A imagem final fica com poucos MB e sem o Node.</p>`,
        code: `FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80`,
        ex: [
          { t: 'choice', q: 'O que <code class="i">COPY --from=build</code> faz?', opts: ['Copia arquivos da etapa chamada "build" do mesmo Dockerfile', 'Baixa a imagem build do Docker Hub', 'Copia do host', 'Executa o build de novo'], ans: 0 }
        ] }
    ] },
    { title: 'Dados e rede', desc: 'Volumes, portas e redes', lessons: [
      { id: 'dk-vol', title: 'Volumes e redes', text: `<p>Containers são descartáveis: o que é gravado dentro deles some quando são removidos. Para dados que precisam persistir (banco de dados, uploads), use <b>volumes</b>. Containers na mesma <b>rede</b> se encontram pelo nome.</p><ul><li><b>Volume nomeado</b>: <code class="i">-v dados_mysql:/var/lib/mysql</code> (gerenciado pelo Docker)</li><li><b>Bind mount</b>: <code class="i">-v $(pwd):/app</code> (pasta do seu PC, ótimo para desenvolvimento)</li></ul>`,
        code: `docker volume create dados_mysql
docker network create rede_app

docker run -d --name db --network rede_app \\
  -e MYSQL_ROOT_PASSWORD=secreta -e MYSQL_DATABASE=suporte \\
  -v dados_mysql:/var/lib/mysql mysql:8

docker run -d --name app --network rede_app \\
  -e DB_HOST=db -p 8000:8000 -v "$(pwd)":/app minha-app

docker volume ls
docker network inspect rede_app`,
        ex: [
          { t: 'choice', q: 'Dentro do container "app", qual host usar para acessar o MySQL do container "db" na mesma rede?', opts: ['db', 'localhost', '127.0.0.1', 'mysql.local'], ans: 0, exp: 'localhost dentro de um container é o próprio container. Na mesma rede Docker, use o nome do serviço/container.' },
          { t: 'choice', q: 'Você removeu e recriou o container do MySQL e os dados sumiram. O que faltou?', opts: ['Um volume para /var/lib/mysql', 'Publicar a porta 3306', 'Usar a tag latest', 'Rodar com -it'], ans: 0 }
        ] }
    ] },
    { title: 'Docker Compose', desc: 'Vários containers com um arquivo', lessons: [
      { id: 'dk-compose', title: 'Compose: Laravel + MySQL', text: `<p>O <b>Docker Compose</b> descreve vários serviços (app, banco, redis, nginx) num único <code class="i">compose.yaml</code> e sobe tudo com um comando. Cada serviço vira um host na rede interna com o nome do serviço.</p>`,
        code: `services:
  app:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - .:/var/www/html
    environment:
      DB_HOST: db
      DB_DATABASE: suporte
      DB_PASSWORD: secreta
    depends_on:
      - db

  db:
    image: mysql:8
    environment:
      MYSQL_ROOT_PASSWORD: secreta
      MYSQL_DATABASE: suporte
    volumes:
      - dados:/var/lib/mysql

volumes:
  dados:`,
        after: `<pre class="code">${DL.hl(`docker compose up -d
docker compose ps
docker compose logs -f app
docker compose exec app php artisan migrate
docker compose down`, 'docker')}</pre><div class="tip">No Laravel existe o <b>Sail</b> (<code class="i">php artisan sail:install</code>), que gera um compose pronto.</div>`,
        ex: [
          { t: 'fill', q: 'Rode as migrations dentro do serviço app.', code: `docker compose ___ app php artisan migrate`, ans: ['exec'] },
          { t: 'choice', q: 'O que <code class="i">docker compose down -v</code> faz além de parar os containers?', opts: ['Apaga também os volumes (os dados do banco!)', 'Mostra mais detalhes', 'Atualiza as imagens', 'Nada além disso'], ans: 0 },
          { t: 'choice', q: '<code class="i">depends_on</code> garante que o MySQL está pronto para receber conexões?', opts: ['Não: só garante a ordem de início. Para "pronto", use healthcheck', 'Sim, sempre', 'Só no Linux', 'Só com a tag latest'], ans: 0 }
        ] }
    ] },
    { title: 'Boas práticas', desc: 'Imagens pequenas, seguras e previsíveis', lessons: [
      { id: 'dk-boas', title: 'Boas práticas', text: `<ul><li>Use tags fixas (<code class="i">php:8.3-fpm</code>) em vez de <code class="i">latest</code></li><li>Crie um <code class="i">.dockerignore</code> (node_modules, .git, .env, vendor)</li><li>Não coloque senhas na imagem: passe por variáveis de ambiente ou secrets</li><li>Rode como usuário não-root (<code class="i">USER</code>)</li><li>Adicione <code class="i">HEALTHCHECK</code></li><li>Uma responsabilidade por container</li></ul>`,
        code: `# .dockerignore
.git
node_modules
vendor
.env
storage/logs/*

# Dockerfile
FROM php:8.3-fpm-alpine
RUN addgroup -S app && adduser -S app -G app
WORKDIR /var/www/html
COPY --chown=app:app . .
USER app
HEALTHCHECK --interval=30s CMD wget -qO- http://localhost:9000/ping || exit 1`,
        ex: [
          { t: 'choice', q: 'Por que colocar <code class="i">.env</code> no .dockerignore?', opts: ['Para senhas e chaves não irem parar dentro da imagem', 'Para a imagem ficar mais rápida', 'Porque o Docker não lê .env', 'Para evitar conflito de porta'], ans: 0 },
          { t: 'choice', q: 'Qual o risco de usar a tag <code class="i">latest</code> em produção?', opts: ['A versão pode mudar sem aviso e quebrar a aplicação', 'Nenhum', 'É mais lenta', 'Não tem suporte a volumes'], ans: 0 }
        ] }
    ] }
  ],
  snippets: [
    { t: 'Limpeza geral', c: `docker ps -a
docker container prune
docker image prune -a
docker volume ls
docker system df` }
  ]
};

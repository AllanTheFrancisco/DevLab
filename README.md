# DevLab – Laboratório de Programação

Plataforma web para aprender a programar, que roda 100% no navegador (local ou no GitHub Pages).

## Como abrir
Dê dois cliques em `index.html`. Também funciona publicado no GitHub Pages.

## O que tem
- **Seletor de trilha:** Python, JavaScript, PHP, Laravel, React, SQL, Linux, Docker e Apresentação técnica
- **Guia de aprendizado:** módulos e lições com teoria, exemplo, digitação e exercícios
- **Digitação de código:** o código aparece em contorno e você digita por cima (PPM, precisão, recordes)
- **Desafios de lógica:** "Qual a saída?", completar lacunas, ordenar linhas e conceitos.
  Em JavaScript/React há desafios de escrever código, executados no navegador e corrigidos por testes.
- **Projetos com 5 níveis:** jogo → quiz, gerenciador de tarefas, sistema de chamados, monitor de hosts, calculadora de sub-redes, containerizar e publicar (Linux/Docker) e apresentar seu projeto, com dicas específicas para cada linguagem
- **Documentação:** 178 comandos explicados (sintaxe, descrição e exemplo) com busca em todas as linguagens
- **Cola de sintaxe:** Python × JavaScript × PHP
- **Como estudar:** método, pensamento lógico e leitura de erros

O progresso fica salvo no navegador (localStorage).

## Adicionar conteúdo
Cada linguagem fica em `js/data/<linguagem>.js`. Uma lição tem `id`, `title`, `text` (HTML), `code` e `ex` (exercícios dos tipos `output`, `choice`, `fill`, `order` e `code`). Os projetos ficam em `js/data/projects.js` e a documentação em `js/data/docs.js` (cada item: `[categoria, nome, sintaxe, descrição, exemplo]`).

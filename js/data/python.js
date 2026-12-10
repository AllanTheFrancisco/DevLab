DL.langs.python = {
  id: 'python', name: 'Python', short: 'Py', tag: 'Linguagem', color: '#ffd43b', hl: 'python',
  desc: 'Sintaxe limpa, ótima para começar. Usada em automação, scripts de rede, dados e APIs (Flask/FastAPI).',
  intro: 'Python é a porta de entrada ideal: lê-se quase como português estruturado. A indentação (os espaços no início da linha) faz parte da sintaxe e define os blocos.',
  modules: [
    { title: 'Fundamentos', desc: 'Variáveis, tipos e saída na tela', lessons: [
      { id: 'py-vars', title: 'Variáveis e print', text: `<p>Uma <b>variável</b> é um nome que aponta para um valor. Em Python você não declara o tipo: ele é descoberto pelo valor.</p><ul><li><code class="i">str</code> texto, entre aspas</li><li><code class="i">int</code> inteiro e <code class="i">float</code> decimal (use ponto: 1.65)</li><li><code class="i">bool</code>: <code class="i">True</code> ou <code class="i">False</code> (com maiúscula)</li></ul><p>A <b>f-string</b> (<code class="i">f"..."</code>) coloca variáveis dentro do texto usando chaves.</p>`,
        code: `nome = "Ana"
idade = 28
altura = 1.65
ativo = True

print("Olá,", nome)
print(type(idade), type(altura), type(ativo))
print(f"{nome} tem {idade} anos")`,
        ex: [
          { t: 'output', code: `x = 5
y = x
x = 10
print(y)`, opts: ['5', '10', 'x', 'Erro'], ans: 0, exp: 'y recebeu o VALOR de x (5) no momento da atribuição. Mudar x depois não altera y.' },
          { t: 'fill', q: 'Complete para imprimir "Oi, Bia" usando f-string.', code: `nome = "Bia"
print(___"Oi, {nome}")`, ans: ['f'], exp: 'O prefixo f antes das aspas ativa a interpolação: {nome} é trocado pelo valor.' },
          { t: 'choice', q: 'Qual destes é um nome de variável <b>inválido</b> em Python?', opts: ['2nome', 'nome_2', '_nome', 'nomeCliente'], ans: 0, exp: 'Nomes não podem começar com número. O padrão em Python é snake_case: nome_cliente.' }
        ] },
      { id: 'py-tipos', title: 'Tipos e conversão', text: `<p>O que vem do teclado (<code class="i">input()</code>) é sempre <b>texto</b>. Para fazer contas, converta com <code class="i">int()</code> ou <code class="i">float()</code>; para juntar com texto, use <code class="i">str()</code>.</p><ul><li><code class="i">/</code> divisão normal (sempre float)</li><li><code class="i">//</code> divisão inteira, <code class="i">%</code> resto, <code class="i">**</code> potência</li></ul>`,
        code: `entrada = "42"
numero = int(entrada)
print(numero + 8)
print(entrada + "8")

preco = float("19.90")
print(round(preco * 3, 2))
print(7 // 2, 7 % 2, 2 ** 10)`,
        ex: [
          { t: 'output', code: `print("3" * 3)`, opts: ['333', '9', 'Erro', '3 3 3'], ans: 0, exp: 'Texto * inteiro repete o texto. "3" é str, então vira "333".' },
          { t: 'output', code: `print(7 // 2, 7 % 2, 7 / 2)`, opts: ['3 1 3.5', '3.5 1 3', '3 1 3', '4 1 3.5'], ans: 0, exp: '// é a divisão inteira (3), % é o resto (1) e / é a divisão real (3.5).' },
          { t: 'fill', q: 'Converta o texto digitado para número inteiro.', code: `idade = ___(input("Idade: "))
print(idade + 1)`, ans: ['int'] }
        ] }
    ] },
    { title: 'Decisões', desc: 'if, elif, else e operadores lógicos', lessons: [
      { id: 'py-if', title: 'if, elif e else', text: `<p>O programa escolhe um caminho conforme uma <b>condição</b> verdadeira ou falsa. Python testa de cima para baixo e executa <b>só o primeiro</b> bloco cuja condição for verdadeira.</p><p>Comparações: <code class="i">==</code> <code class="i">!=</code> <code class="i">&gt;</code> <code class="i">&gt;=</code> <code class="i">&lt;</code> <code class="i">&lt;=</code>. Lógicos: <code class="i">and</code>, <code class="i">or</code>, <code class="i">not</code>.</p><div class="tip">Não esqueça os dois-pontos no fim do if e a indentação de 4 espaços no bloco.</div>`,
        code: `nota = 7.5

if nota >= 9:
    conceito = "A"
elif nota >= 7:
    conceito = "B"
elif nota >= 5:
    conceito = "C"
else:
    conceito = "D"

print(f"Nota {nota} -> conceito {conceito}")`,
        ex: [
          { t: 'output', code: `x = 15
if x > 10:
    print("grande")
elif x > 5:
    print("médio")
else:
    print("pequeno")`, opts: ['grande', 'médio', 'grande e médio', 'pequeno'], ans: 0, exp: 'Embora 15 > 5 também seja verdade, o elif só é testado se o if anterior for falso.' },
          { t: 'fill', q: 'Ligar o ar só se estiver calor E não estiver chovendo.', code: `if temperatura > 30 ___ not chovendo:
    print("Ligar o ar")`, ans: ['and'] },
          { t: 'output', code: `usuario = ""
if usuario:
    print("logado")
else:
    print("anônimo")`, opts: ['anônimo', 'logado', 'Erro', 'None'], ans: 0, exp: 'Texto vazio, 0, lista vazia e None são considerados falsos ("falsy") num if.' },
          { t: 'order', q: 'Monte um programa que diz se um número é par ou ímpar.', lines: ['n = int(input("Número: "))', 'if n % 2 == 0:', '    print("par")', 'else:', '    print("ímpar")'] }
        ] }
    ] },
    { title: 'Repetição', desc: 'for, range, while, break e continue', lessons: [
      { id: 'py-for', title: 'Laço for e range', text: `<p>O <code class="i">for</code> percorre cada item de uma sequência. <code class="i">range(inicio, fim)</code> gera números <b>sem incluir o fim</b>: range(1, 6) → 1, 2, 3, 4, 5.</p><p>Padrão <b>acumulador</b>: comece com 0 e some dentro do laço.</p>`,
        code: `frutas = ["maçã", "banana", "uva"]
for fruta in frutas:
    print(fruta.upper())

for i in range(1, 6):
    print(i, "ao quadrado é", i ** 2)

total = 0
for n in range(1, 101):
    total += n
print("Soma de 1 a 100:", total)`,
        ex: [
          { t: 'output', q: 'Quais números aparecem (um por linha)?', code: `for i in range(3):
    print(i)`, opts: ['0 1 2', '1 2 3', '0 1 2 3', '1 2'], ans: 0, exp: 'range(3) começa em 0 e para antes do 3.' },
          { t: 'output', code: `total = 0
for n in [4, 7, 1]:
    if n > 3:
        total += n
print(total)`, opts: ['11', '12', '7', '4'], ans: 0, exp: 'Teste de mesa: 4 > 3 → total=4; 7 > 3 → total=11; 1 não entra. Resultado 11.' },
          { t: 'fill', q: 'Imprima os números de 1 a 10.', code: `for n in range(1, ___):
    print(n)`, ans: ['11'], exp: 'O fim do range é exclusivo, então para chegar ao 10 use 11.' }
        ] },
      { id: 'py-while', title: 'while, break e continue', text: `<p>O <code class="i">while</code> repete <b>enquanto</b> a condição for verdadeira. Cuidado com o laço infinito: algo dentro do bloco precisa mudar a condição.</p><ul><li><code class="i">break</code> sai do laço na hora</li><li><code class="i">continue</code> pula para a próxima volta</li></ul>`,
        code: `senha_correta = "1234"
tentativas = 0

while tentativas < 3:
    tentativa = input("Senha: ")
    if tentativa == senha_correta:
        print("Acesso liberado")
        break
    tentativas += 1
    print(f"Senha errada ({tentativas}/3)")

if tentativas == 3:
    print("Usuário bloqueado")`,
        ex: [
          { t: 'output', q: 'O que é impresso (um por linha)?', code: `for n in range(6):
    if n == 2:
        continue
    if n == 4:
        break
    print(n)`, opts: ['0 1 3', '0 1 2 3', '0 1 3 5', '0 1'], ans: 0, exp: 'n=2 é pulado pelo continue; em n=4 o break encerra o laço antes de imprimir.' },
          { t: 'order', q: 'Contagem regressiva: 3, 2, 1 e depois "Fogo!".', lines: ['contador = 3', 'while contador > 0:', '    print(contador)', '    contador -= 1', 'print("Fogo!")'], extra: ['    contador += 1'] }
        ] }
    ] },
    { title: 'Coleções', desc: 'Listas, dicionários e compreensões', lessons: [
      { id: 'py-list', title: 'Listas', text: `<p>Lista guarda vários valores em ordem: <code class="i">[8, 6.5, 9]</code>. O índice começa em <b>0</b>; índice negativo conta do fim (-1 é o último).</p><p>Fatiamento: <code class="i">lista[1:3]</code> pega do índice 1 até antes do 3.</p>`,
        code: `notas = [8, 6.5, 9, 7]
notas.append(10)
print(len(notas), notas[0], notas[-1])
print(sorted(notas))
print(notas[1:3])

media = sum(notas) / len(notas)
print(f"Média: {media:.1f}")`,
        ex: [
          { t: 'output', code: `a = [1, 2, 3]
b = a
b.append(4)
print(a)`, opts: ['[1, 2, 3, 4]', '[1, 2, 3]', '[4]', 'Erro'], ans: 0, exp: 'b = a não copia a lista: as duas variáveis apontam para a MESMA lista. Para copiar use a.copy().' },
          { t: 'output', code: `print([10, 20, 30, 40, 50][1:4])`, opts: ['[20, 30, 40]', '[10, 20, 30, 40]', '[20, 30, 40, 50]', '[30, 40]'], ans: 0 },
          { t: 'fill', q: 'Adicione "Rede" ao final da lista.', code: `setores = ["Suporte", "Financeiro"]
setores.___("Rede")`, ans: ['append'] }
        ] },
      { id: 'py-dict', title: 'Dicionários', text: `<p>Dicionário guarda pares <b>chave → valor</b>, ideal para representar um registro (um cliente, um chamado). Acesse com <code class="i">d["chave"]</code> ou, com segurança, <code class="i">d.get("chave", padrão)</code>.</p>`,
        code: `cliente = {"nome": "Carlos", "plano": "500MB", "ativo": True}
print(cliente["nome"])

cliente["cidade"] = "Londrina"
for chave, valor in cliente.items():
    print(chave, "=", valor)

print(cliente.get("telefone", "não informado"))`,
        ex: [
          { t: 'fill', q: 'Percorra chave e valor ao mesmo tempo.', code: `for chave, valor in cliente.___():
    print(chave, valor)`, ans: ['items'] },
          { t: 'output', code: `d = {"a": 1}
d["a"] += 1
d["b"] = d.get("b", 0) + 1
print(d)`, opts: ["{'a': 2, 'b': 1}", "{'a': 1, 'b': 1}", "{'a': 2}", 'Erro: chave b não existe'], ans: 0, exp: 'get("b", 0) devolve 0 quando a chave não existe, evitando o KeyError. É o padrão de CONTADOR com dicionário.' },
          { t: 'choice', q: 'O que acontece em <code class="i">cliente["email"]</code> se a chave não existir?', opts: ['KeyError', 'Retorna None', 'Retorna ""', 'Cria a chave vazia'], ans: 0 }
        ] },
      { id: 'py-comp', title: 'List comprehension', text: `<p>Uma forma curta de criar listas a partir de outras: <code class="i">[expressão for item in lista if condição]</code>. Substitui o padrão "lista vazia + for + append".</p>`,
        code: `numeros = [1, 2, 3, 4, 5, 6]
quadrados = [n ** 2 for n in numeros]
pares = [n for n in numeros if n % 2 == 0]
print(quadrados)
print(pares)

hosts = ["8.8.8.8", "", "1.1.1.1"]
validos = [h for h in hosts if h]
print(validos)`,
        ex: [
          { t: 'output', code: `print([x * 2 for x in range(4) if x != 2])`, opts: ['[0, 2, 6]', '[0, 2, 4, 6]', '[2, 6]', '[0, 1, 3]'], ans: 0, exp: 'range(4) = 0,1,2,3. O 2 é filtrado. Os outros são dobrados: 0, 2, 6.' },
          { t: 'fill', q: 'Crie a lista só com os nomes em maiúsculas.', code: `nomes = ["ana", "bia"]
maiusculos = [n.upper() ___ n in nomes]`, ans: ['for'] }
        ] }
    ] },
    { title: 'Funções', desc: 'Reutilizar e organizar código', lessons: [
      { id: 'py-def', title: 'Criando funções', text: `<p>Função é um bloco com nome que recebe <b>parâmetros</b> e devolve um resultado com <code class="i">return</code>. Sem return, ela devolve <code class="i">None</code>.</p><p>Parâmetros podem ter valor padrão (<code class="i">minimo=7</code>) e ser passados pelo nome.</p><div class="tip">Boa função faz UMA coisa e tem nome de verbo: calcular_media, validar_ip, enviar_alerta.</div>`,
        code: `def calcular_media(notas):
    if not notas:
        return 0
    return sum(notas) / len(notas)

def situacao(media, minimo=7):
    return "Aprovado" if media >= minimo else "Reprovado"

m = calcular_media([8, 6, 9])
print(round(m, 2), situacao(m))
print(situacao(6.5, minimo=6))`,
        ex: [
          { t: 'output', code: `def dobro(x):
    x = x * 2

valor = 5
dobro(valor)
print(valor)`, opts: ['5', '10', 'None', 'Erro'], ans: 0, exp: 'A função muda só a variável local x e não devolve nada (sem return). valor continua 5.' },
          { t: 'output', code: `def f(a, b=2):
    return a * b

print(f(3), f(3, 3))`, opts: ['6 9', '6 6', '9 9', '5 6'], ans: 0 },
          { t: 'order', q: 'Monte a função que conta vogais de um texto.', lines: ['def contar_vogais(texto):', '    total = 0', '    for letra in texto.lower():', '        if letra in "aeiou":', '            total += 1', '    return total'], extra: ['        return total'] }
        ] }
    ] },
    { title: 'Textos', desc: 'Métodos de string', lessons: [
      { id: 'py-str', title: 'Trabalhando com strings', text: `<p>Strings têm muitos métodos úteis: <code class="i">strip()</code> remove espaços das pontas, <code class="i">split()</code> quebra em lista, <code class="i">join()</code> junta uma lista, <code class="i">replace()</code> troca trechos, <code class="i">lower()/upper()</code> mudam a caixa.</p><p>Fatiamento também vale: <code class="i">s[::-1]</code> inverte.</p>`,
        code: `frase = "  Aprender Python é divertido  "
limpa = frase.strip()
print(limpa.lower())
print(limpa.replace("Python", "lógica"))

palavras = limpa.split(" ")
print(len(palavras), palavras[1])
print("-".join(["a", "b", "c"]))

ip = "192.168.0.10"
octetos = [int(o) for o in ip.split(".")]
print(octetos)`,
        ex: [
          { t: 'output', code: `s = "redes"
print(s[::-1], s[0], len(s))`, opts: ['seder r 5', 'redes r 5', 'seder s 5', 'seder r 4'], ans: 0 },
          { t: 'fill', q: 'Quebre o IP em octetos.', code: `partes = "10.0.0.1".___(".")
print(partes)  # ['10', '0', '0', '1']`, ans: ['split'] },
          { t: 'output', code: `print(", ".join(["a", "b", "c"]))`, opts: ['a, b, c', "['a', 'b', 'c']", 'abc', 'a,b,c'], ans: 0 }
        ] }
    ] },
    { title: 'Erros e exceções', desc: 'try, except, finally e raise', lessons: [
      { id: 'py-try', title: 'try / except', text: `<p>Quando algo dá errado, Python lança uma <b>exceção</b>. Com <code class="i">try/except</code> você trata o erro em vez de deixar o programa quebrar. <code class="i">finally</code> sempre executa. <code class="i">raise</code> lança um erro de propósito.</p><ul><li><code class="i">ValueError</code> valor inválido (int("abc"))</li><li><code class="i">ZeroDivisionError</code>, <code class="i">KeyError</code>, <code class="i">IndexError</code>, <code class="i">FileNotFoundError</code></li></ul>`,
        code: `def dividir(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        print("Não é possível dividir por zero")
        return None
    finally:
        print("Divisão tentada")

print(dividir(10, 2))
print(dividir(5, 0))`,
        ex: [
          { t: 'output', code: `try:
    n = int("abc")
    print("ok")
except ValueError:
    print("valor inválido")`, opts: ['valor inválido', 'ok', 'ok e valor inválido', 'ValueError'], ans: 0, exp: 'int("abc") falha; o print("ok") nunca roda e o fluxo pula para o except.' },
          { t: 'choice', q: 'Qual exceção ocorre em <code class="i">[1, 2, 3][5]</code>?', opts: ['IndexError', 'KeyError', 'ValueError', 'TypeError'], ans: 0 },
          { t: 'fill', q: 'Lance um erro se o valor for negativo.', code: `if valor < 0:
    ___ ValueError("Valor negativo")`, ans: ['raise'] }
        ] }
    ] },
    { title: 'Orientação a objetos', desc: 'Classes, objetos e métodos', lessons: [
      { id: 'py-class', title: 'Classes e objetos', text: `<p>Uma <b>classe</b> é um molde; um <b>objeto</b> é algo criado a partir dele. <code class="i">__init__</code> é o construtor e <code class="i">self</code> é o próprio objeto. Métodos são funções que pertencem à classe.</p>`,
        code: `class Conta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, valor):
        if valor <= 0:
            raise ValueError("Valor inválido")
        self.saldo += valor

    def __str__(self):
        return f"{self.titular}: R$ {self.saldo:.2f}"

c = Conta("Ana")
c.depositar(150)
print(c)`,
        ex: [
          { t: 'output', code: `class Ponto:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def mover(self, dx):
        self.x += dx

p = Ponto(1, 2)
p.mover(3)
print(p.x, p.y)`, opts: ['4 2', '1 2', '3 2', '4 5'], ans: 0 },
          { t: 'fill', q: 'Todo método recebe o próprio objeto como primeiro parâmetro.', code: `class Host:
    def __init__(___, ip):
        self.ip = ip`, ans: ['self'] },
          { t: 'choice', q: 'O que <code class="i">__str__</code> define?', opts: ['Como o objeto aparece no print()', 'O construtor', 'Um atributo privado', 'A comparação entre objetos'], ans: 0 }
        ] },
      { id: 'py-files', title: 'Arquivos, JSON e módulos', text: `<p>Use <code class="i">import</code> para trazer módulos. O <code class="i">with open(...)</code> abre e fecha o arquivo sozinho. O módulo <code class="i">json</code> converte dicionário ↔ texto JSON, formato usado por APIs e arquivos de configuração.</p>`,
        code: `import json
from pathlib import Path

dados = {"hosts": ["8.8.8.8", "1.1.1.1"], "intervalo": 30}
Path("config.json").write_text(json.dumps(dados, indent=2))

config = json.loads(Path("config.json").read_text())
for host in config["hosts"]:
    print("Monitorando", host)

with open("log.txt", "a") as arquivo:
    arquivo.write("Monitor iniciado\\n")`,
        ex: [
          { t: 'order', q: 'Mostre só as linhas que contêm "ERRO" no arquivo de log.', lines: ['with open("log.txt") as arquivo:', '    for linha in arquivo:', '        if "ERRO" in linha:', '            print(linha.strip())'], extra: ['arquivo.close()'] },
          { t: 'fill', q: 'Converta o texto JSON em dicionário.', code: `import json
config = json.___('{"porta": 22}')
print(config["porta"])`, ans: ['loads'], exp: 'loads = load string (texto → objeto). dumps faz o caminho inverso (objeto → texto).' }
        ] }
    ] }
  ],
  snippets: [
    { t: 'FizzBuzz', c: `for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)` },
    { t: 'Validar IPv4', c: `def ip_valido(ip):
    partes = ip.split(".")
    if len(partes) != 4:
        return False
    for p in partes:
        if not p.isdigit() or not 0 <= int(p) <= 255:
            return False
    return True

print(ip_valido("192.168.1.1"), ip_valido("300.1.1.1"))` },
    { t: 'Busca binária', c: `def busca_binaria(lista, alvo):
    inicio, fim = 0, len(lista) - 1
    while inicio <= fim:
        meio = (inicio + fim) // 2
        if lista[meio] == alvo:
            return meio
        if lista[meio] < alvo:
            inicio = meio + 1
        else:
            fim = meio - 1
    return -1` },
    { t: 'Requisição HTTP (requests)', c: `import requests

resposta = requests.get("https://api.github.com", timeout=5)
print(resposta.status_code)
print(resposta.elapsed.total_seconds(), "segundos")` }
  ]
};

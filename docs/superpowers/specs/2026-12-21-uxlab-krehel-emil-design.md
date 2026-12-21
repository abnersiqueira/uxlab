# uxlab: o que faltava de Krehel e Emil

Data: 2026-12-21. Estado: aprovado pelo usuário na conversa. Base: uxlab 0.4.3 (`043be78`).
Fontes: `jakubkrehel/skills` em `2c72762`, `emilkowalski/skills` em `82d613b` (ambos MIT).

## Intenção

Trazer dos dois repositórios o que melhora a uxlab ou trabalha junto com ela, sem skills novas disputando o mesmo pedido.

O que a comparação mostrou:

- **Largura nunca é medida.** O gate captura 390 e 1440 e procura estouro no olho. O que quebra entre as duas passa.
- **Dois testes de estresse.** `harden/break` (Krehel) e a skill solta `break-ui` (Emil) fazem o mesmo trabalho; só a segunda liga sintoma a causa e correção.
- **Skills de movimento sem ligação.** `gestures`, `choreograph`, `animation-performance` e `remove-animations` estão instaladas e nada na uxlab as chama. `review-animations` é chamada, mas tem `disable-model-invocation`, então só funciona lendo o arquivo.
- **Desenho pronto não tem caminho.** Com um frame do Pencil, um link do Figma ou uma imagem, a uxlab ainda passa pela etapa de direções, e nada mapeia valor do desenho para token.
- **Efeito de referência é copiado de olho.** A captura mede tipografia, cor e espaço, não a pilha de camadas de um efeito.
- **`better-*` atrasadas**: 28 arquivos nas 8 skills.

## Objetivos

1. `harden viewport`: mede de 320 a 1920px, incluindo os dois lados de cada breakpoint, e nomeia o elemento que estoura.
2. Um teste de estresse só, em `harden/break`, com a tabela sintoma → causa → correção.
3. As skills soltas de movimento chamadas por sintoma, a partir de `references/motion.md`.
4. Receita `from-design`: do Pencil, Figma ou imagem para código, por token, comparada com o desenho.
5. Receita `effect`: como um efeito foi feito, com cada afirmação marcada como medida, derivada ou inferida.
6. `better-*` e revisão de diff atualizadas, guardando nas referências da casa as regras úteis que o upstream cortou.

**Fora:** `variant` (o seletor do Emil cobre), `afk` e `upskill` (não são de UI), `ask-emil` (o hub já roteia), `pick-ui-library`, `write-swift`, `animate-expo` e `ask-sonner` (as duas últimas já roteadas).

**Fracasso mesmo funcionando:** etapa nova em ajuste pequeno. T0 e T1 não ganham passo nenhum.

## Restrições

- WCAG 2.2 AA e os tokens do repo ficam acima do desenho recebido.
- Todo passo de browser passa por `scripts/pw.sh`; nada entra no `package.json` de projeto.
- `vendor/fix-layout-shift/scripts/shifts.cjs` continua: o sync roda por nome, nunca geral.
- As skills soltas do Emil continuam soltas em `~/.agents/skills` (decisão de 2026-12-15).

## Abordagens

- **A. Upstream fixado em `vendor/` mais um adaptador fino (escolhida).** É o padrão de `layout-shift` e `interrupt`: o texto do autor segue atualizável por `skillsctl sync`, e o adaptador diz só o que muda na uxlab.
- **B. Reescrever tudo como referência própria.** Mais coeso, porém cada atualização vira trabalho manual.
- **C. Instalar como skills separadas.** Zero trabalho, e várias skills disputando o mesmo pedido.

`harden/break` já é uma adaptação própria, então ali o conteúdo do Emil entra reescrito e citado.

## Decisões minhas

- A varredura lê os breakpoints do CSS carregado; `--at` fica para os que vivem em JavaScript.
- `--click` entra em todos os comandos do `validate`: menu e diálogo são os estados que mais quebram em tela pequena.
- Desenho que falha em AA é construído na versão que passa, e a diferença vai no relatório.
- Versão 0.5.0.

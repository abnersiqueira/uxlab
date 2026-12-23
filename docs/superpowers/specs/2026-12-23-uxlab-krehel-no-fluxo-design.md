# uxlab: o material do Krehel dentro do fluxo

Data: 2026-12-23. Estado: aprovado pelo usuário na conversa. Base: uxlab 0.5.1 (`f14e139`).
Fonte: `jakubkrehel/skills` em `2c72762` (MIT), já fixado em `vendor/`.

## Intenção

A 0.5.0 trouxe as skills. Elas entraram em `vendor/`, mas quase nenhuma etapa as abre. Esta versão liga o que já existe, sem skill nova.

O que a medição mostrou:

- `improve`, `gate` e `direction` não citam nenhuma `better-*`; a lista de `toolchain.md` esquece a `better-writing`.
- `ui-scan.sh` não pegou 28 de 30 padrões escolhidos nas tabelas "Before you finish". Nos projetos do usuário: 27 "com sucesso", 4 botões travados por formulário inválido.
- A severidade do gate não fixa piso para falhas que a `better-interface` trata como graves sempre.
- Nada manda tentar reprovar a própria mudança (ideia da `afk`, passo 7).
- O anel de foco do seletor de estados é branco e some em página clara.

## Objetivos

1. Cada lente do `improve` lê a tabela "Before you finish" da sua `better-*`.
2. `ui-scan.sh` ganha 11 regras e amplia 1, com termos em português, cada uma com um caso que pega e um que ignora.
3. O gate tem um piso de severidade e uma ordem de conserto: apagar, usar o nativo, reusar, corrigir o valor, adicionar.
4. `harden` ganha o passo `reject`, só em T2.
5. Prova: o scan da 0.5.1 e o da 0.6.0 na mesma tela do take4me, com cada achado novo conferido no código.

**Fora:** `afk` como ronda (decisão do usuário depois desta versão), `upskill`, `variant`. Fora do scan: `100vw`, `layoutId`, plural manual, `min-w-0`, `shrink-0` e `1fr`, que no código real são quase sempre uso legítimo; a varredura de larguras acha os que quebram.

**Fracasso mesmo funcionando:** etapa nova em ajuste pequeno, ou um scan que ninguém lê porque grita demais.

## Restrições

- T0 e T1 não ganham etapa nem leitura.
- As referências da casa vencem `vendor/`. `vendor/` não é editado.
- Regra nova do scan nasce em `check`; `fix` só quando não há uso legítimo.
- Referência nova ganha linha no hub; notação `domain/name`; arquivo derivado abre com o comentário de origem.

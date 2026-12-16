# uxlab: direção de design antes do build

Data: 2026-12-15. Estado: proposta, aguardando aprovação. Base: uxlab 0.3.0 (`d1ba96c`).

## Intenção

Os desenhos e as melhorias de tela saem fracos. A nova versão do uxlab precisa construir e ajustar telas melhor, sem perder referência.

O que a leitura do pacote e do uso mostrou:

- **A parte visual nunca é decidida.** O único briefing registrado (`um produto real/.uxlab/features/settings.md`, 15 linhas) trata só de comportamento: job, fluxo, estados, textos, acessibilidade. Nada sobre hierarquia, organização da página ou referência.
- **Referências são opcionais e nunca rodaram.** No hub, `inspo` aparece como extra do `plan` e `grade` só roda "when `.uxlab/refs/board.json` exists". Nenhum repo tem `.uxlab/refs`. O scout, o art-director e o critic existem e não entram no caminho.
- **Melhorar significa manter.** O modo Polish é "mesmo conceito" e a regra da casa manda estender o sistema existente. Não há modo em que a direção esteja aberta.
- **Três conversas que não se falam.** O `brainstorming` só sai para `writing-plans`; `craft` e `uxlab` fazem cada um o seu briefing.

## Objetivos

1. Uma entrada só para trabalho de tela: `uxlab`.
2. Nenhuma tela T2 chega ao build sem uma direção visual escolhida pelo usuário e apoiada em referências reais.
3. Nada é mostrado sem ter sido olhado renderizado e comparado com as referências.
4. Cada correção do usuário vira regra, com o porquê, no `DESIGN.md`.
5. Todo o material público do Emil Kowalski presente, atual, com uma fonte só por skill.

**Fora do escopo:** cortar referências (as 260 do Sumi ficam), sites de marketing (`taste` e `frontend-design` continuam), mudar o Superpowers, reescrever o gate de `harden` e `ship`.

**O que seria fracasso mesmo funcionando:** cerimônia nova para ajuste pequeno; três opções que são a mesma tela com outra cor; a nota do critic decidir no lugar do olho do usuário.

## Restrições

- `DESIGN.md` do repo e WCAG 2.2 AA continuam acima de qualquer skill.
- Licenças: craft (MIT, Diego Fernandes), Superpowers (MIT) e `emilkowalski/skills` (MIT) pedem o aviso de copyright no `NOTICE`. Os artigos do Emil não têm licença: a regra é reescrita com citação, sem copiar prosa nem código. Cursos pagos (animations.dev, aiforui.dev) ficam de fora.
- Tem de funcionar em Codex e pi, que não têm hook de sessão: o roteamento vem do router, não de bootstrap.
- O repo tem 15 arquivos modificados e não commitados, dois deles (`skills/uxlab/SKILL.md`, `references/toolchain.md`) no centro desta mudança. A implementação parte desse trabalho, não de `HEAD`.

## Abordagens

- **A. Fusão no uxlab (escolhida).** O uxlab vira o único pacote de design de produto: absorve a conversa do `brainstorming`, as opções, os estados e a crítica do `craft`, e torna obrigatórios os agentes que já tem. Um briefing, um estado, uma entrada. Custo: passamos a manter o que absorvemos.
- **B. Orquestração.** Os plugins ficam instalados e o hub só chama cada um. Atualizações vêm de graça, mas continuam três bootstraps disputando a sessão, cada skill com seu briefing e suas paradas, e o `brainstorming` segue saindo só para o plano. É o problema de hoje com uma camada a mais.
- **C. craft mais o plugin do Emil, sem uxlab.** Perde o gate, os scripts de captura, o scout, o critic e as referências que o usuário quer manter.

## O desenho

### Fluxo de uma tela

| # | Estágio | O que acontece | Origem | Parada |
|---|---|---|---|---|
| 0 | Olhar | Captura a tela atual em cada largura e descreve o que vê. Diz em uma linha se o caso é acabamento (Polish) ou conceito (Redesign) | `scripts/pw.sh` | usuário corrige a leitura |
| 1 | Conversa | Uma pergunta por vez: o job, o que está fraco, o que o usuário admira. Devolve o entendimento em blocos curtos | `brainstorming` | |
| 2 | Parede | O scout captura de 3 a 5 referências reais; o art-director monta o board: um traço por referência e a lista do que evitar | agentes do uxlab | usuário confirma o board |
| 3 | Direções | Três direções de fato diferentes, uma mais ousada, com dados reais, lado a lado ou atrás de um seletor. Recomendação primeiro | `craft-explore`, `prototype` do Emil | usuário escolhe ou combina |
| 4 | Briefing | Comportamento, tese visual (o que vem primeiro, estrutura, densidade, o que muda no sistema) e estados | `ux-pass`, `craft-states` | usuário aprova |
| 5 | Build | Como hoje, com as skills do Emil chamadas por gatilho | uxlab | |
| 6 | Crítica | O critic compara o render com o board; passam também as regras do `craft-critique` e as dos artigos do Emil. No máximo duas rodadas. Mostra antes e depois | critic, `craft-critique` | usuário vê |
| 7 | Aprender | Cada correção do usuário vira regra com o porquê no `DESIGN.md` | `learn-taste` do Emil | |
| 8 | Harden e ship | Gate atual, mais interrupção de animações e os dois cheatsheets | gate, `interrupt-ui` | veredito |

### Quem passa por onde

- **T0 e T1** (ajuste descrito, uma peça): direto para o build. T1 em Polish ainda faz os estágios 0 e 6.
- **T2** (tela nova, mudança de fluxo, Redesign): todos os estágios.
- **Redesign** é modo novo, separado do Polish. A regra da casa muda de "estende o sistema existente" para "o sistema é o ponto de partida; em Redesign a direção escolhida pode mudá-lo, e a mudança é feita uma vez, onde o token ou o componente é definido".

### Ligação com o resto do harness

- O briefing do estágio 4 é gravado em `docs/superpowers/specs/` e é o documento que `superpowers:writing-plans` recebe. Uma feature com telas usa o `brainstorming` para o comportamento e entrega as telas ao uxlab.
- O router passa a mandar todo trabalho de tela para `uxlab`. O plugin `craft` é desabilitado ao fim da absorção.
- Direção de design sai do alcance do `ponytail`: "a primeira opção que funciona" vale para o código que implementa a direção escolhida, não para a escolha.

### Pacote do Emil

Upstream: `emilkowalski/skills` em `8660ace` (13/12/2026), 22 skills. Detalhe em `docs/research/2026-12-15-emil-kowalski-upstream.md`.

- **Atualizar as 18 que temos**, todas atrasadas: 8 dentro de `skills/uxlab/vendor/` e 10 soltas em `~/.agents/skills`. A divisão atual fica.
- **Trazer 3 das 4 que faltam** para dentro do uxlab, porque viram estágios: `prototype` (seletor de variantes, estágio 3), `learn-taste` (estágio 7) e `interrupt-ui` (estágio 8). `ask-emil` não entra: o hub já roteia.
- **`fix-layout-shift`:** o upstream apagou `scripts/shifts.cjs`, que o `pw.sh`, o `layout-shift.md` e o README ainda chamam. O script passa a ser do uxlab, com o aviso de licença; o resto sincroniza.
- **Dez regras que só existem em artigos** entram em um arquivo de referência, reescritas e citadas: arrasto de sheet só no topo, teclado virtual, `theme-color` no Safari, geometria da pilha de toasts, linha de progresso e troca de tema com `clip-path`, sublinhado só em links, negrito no lugar de itálico, reticências por CSS e espaçamento em caixa alta, gradiente com curva.
- **`SOURCES.json`** é corrigido: hoje registra hashes de uma versão mais antiga que os arquivos ao lado.

## Entrega em fases

1. **Direção e crítica.** Estágios 0 a 4, 6 e 7, modo Redesign, router. É a fase que ataca a dor.
2. **Emil.** Sincronização, as três skills novas, as regras dos artigos, o script de layout shift.
3. **Resto do craft.** `craft-setup`, `craft-system` e `craft-sync` absorvidos em `init` e `system`; plugin desabilitado; versão nova publicada.

## Como saber que deu certo

- **Estrutural, checável por script:** uma feature T2 só passa a `build` com `refs/board.json`, briefing com tese visual e a direção escolhida registrada; só passa a `ship` com o relatório do critic.
- **Resultado:** a mesma tela real feita pelo fluxo 0.3.0 e pelo novo; o usuário escolhe sem saber qual é qual. A nota do critic entra como segundo sinal.

A fase 1 só é dada como pronta depois dessa comparação. Se o fluxo novo não ganhar, as fases 2 e 3 esperam.

## Decisões tomadas por mim, a confirmar

- Fusão (A), e não orquestração.
- Desabilitar o `craft` ao final.
- Manter as 10 skills do Emil soltas em `~/.agents/skills` em vez de trazer as 22 para o vendor.
- Deixar `taste` como está, para sites.
- As opções do estágio 3 são desenhadas na ferramenta de design quando houver uma conectada (Pencil) e em código atrás do seletor quando não houver.

## Deixado para quem implementa

Nomes e divisão dos arquivos de skill, formato do seletor, campos novos do `state.json`, texto das regras reescritas, número da versão.

## Não lido

Material pago dos cursos, incluindo a skill própria do animations.dev. O site do Emil não tem índice de artigos, então a lista de 18 pode estar incompleta.


## Decisões após a revisão (2026-12-15)

- Referências: o agente busca e escolhe; ao usuário só cabe trocar uma, ou responder a uma pergunta fechada que nomeia um produto específico.
- O teste cego (fluxo antigo contra o novo na mesma tela) não foi executado: fica pendente até haver uma tela para ele.
- Fase 3 (absorver o restante do `craft`) não entrou nesta versão.

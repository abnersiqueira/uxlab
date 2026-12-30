# Interfaces no UXLab

**Objetivo** — Levar a exploração de componentes e a avaliação consolidada ao fluxo comum de Codex e Claude Code.

**Execução** — Seguir `superpowers:executing-plans` na sessão atual. A implementação usa Markdown, o manifesto de fontes de `skillsctl` e os testes nativos do Node.

## 1. Referências

- [x] Em `scripts/refs.test.cjs`, exigir as doze referências do Interfaces com a mesma origem, revisão, quantidade de arquivos e hash do conteúdo. Executar `node --test scripts/refs.test.cjs` e observar a ausência de `variant`.
- [x] Em `skills/uxlab/vendor/`, sincronizar a partir de uma única revisão de `jakubkrehel/skills`. Registrar a origem em `SOURCES.json` e `NOTICE`. Comparar com as pastas originais, repetir o teste e fazer o commit.

## 2. Exploração

- [x] Testar a seleção entre componente, tela e design fornecido. Verificar a falha antes de ligar a nova rota.
- [x] Atualizar `skills/uxlab/SKILL.md`, `references/direction.md` e `references/toolchain.md`. Cobrir escolha, descarte, limpeza e verificação do componente sem o seletor. Rodar os testes de referências e fazer o commit.

## 3. Avaliação única

- [x] Em `scripts/refs.test.cjs`, verificar a passagem das evidências e a saída das lentes sem recursão. Confirmar o teste vermelho.
- [x] Integrar `improve`, `direction`, `harden` e `gate`. Unir causas, manter a maior gravidade confirmada, registrar cobertura, rever correções e bloquear aprovação sem evidência. Preservar auditoria sem escrita. Testar, conferir os caminhos do crítico e fazer o commit.

Consolidação — O utilitário `skills/uxlab/scripts/findings.cjs` lê JSON pela entrada padrão. Ele agrupa observações e verifica as evidências de cada repetição. A saída alimenta o gate. `scripts/findings.test.cjs` cobre causas repetidas, regressões e dados incompletos.

## 4. Entrega

- [ ] Atualizar `README.md` e a versão do plugin. Rodar `node --test --test-concurrency=1 scripts/*.test.cjs`, `claude plugin validate . --strict` e `git diff --check`. Fazer o commit.
- [ ] Instalar a mesma versão nos dois perfis globais. Conferir a descoberta das skills, os arquivos instalados, a validação dos dois clientes e a ausência de duplicações.

# Interfaces no fluxo do UXLab

A equipe quer que um pedido de melhoria de tela use as especialidades do Interfaces no Codex e no Claude Code. O UXLab coordena o trabalho e entrega uma única avaliação. A implementação parte da versão 0.6.0.

## Abordagem

Atualizar as onze referências de Jakub Krehel e incluir a referência de `variant` no próprio plugin. Assim os dois clientes leem a mesma versão por caminhos relativos. Invocar as instalações globais exigiria que cada máquina tivesse as mesmas skills e que uma skill de uso manual pudesse ser chamada automaticamente. Preservar a licença, registrar o commit e validar o conteúdo de cada pasta.

## Decisões

- Em Explore, comparar um componente em contexto, com um eixo explícito, dados constantes e escolha do usuário. Preservar o fluxo de direções para telas inteiras e a fidelidade a um design fornecido. Só a escolha final chega à implementação. Limpar o seletor e validar o resultado.
- Cada etapa entrega evidências para a seguinte. A crítica e as sete especialidades contribuem para o mesmo relatório. A etapa de melhoria retorna ao chamador após as lentes solicitadas. O gate decide gravidade e resultado, preserva o que ficou sem prova e exige nova verificação das correções.
- Manter o caminho curto para mudanças triviais, o escopo local de um componente e o modo de auditoria sem edições. O design system e as regras do projeto continuam valendo. Nenhuma ronda autônoma ou leitura de histórico.
- Distribuir o mesmo plugin de usuário nos dois clientes. Confirmar a descoberta em pasta alheia ao repositório. A publicação remota depende da escolha do usuário.

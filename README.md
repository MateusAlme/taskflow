# TaskFlow

Lista de tarefas feita em HTML, CSS e JavaScript para a prática de Git Flow da disciplina de Tópicos em Computação (2026.2).

A dinâmica foi dividida em cinco rodadas, cada uma simulando uma situação do dia a dia de um time de desenvolvimento. Fiz a atividade sozinho, então assumi os três papéis de cada rodada (dev, reviewer e release manager).

## Como abrir

Não precisa instalar nada. Basta abrir o arquivo `index.html` no navegador.

## Branches

| Branch | Para que serve |
| --- | --- |
| `main` | Versão em produção, só recebe release e hotfix |
| `develop` | Onde as features são integradas |
| `feature/*` | Uma funcionalidade nova, sai da `develop` e volta para ela |
| `release/*` | Preparação de uma versão, sai da `develop` e vai para `main` e `develop` |
| `hotfix/*` | Correção urgente, sai da `main` e vai para `main` e `develop` |

## Rodadas

| Rodada | Entrega | Branch |
| --- | --- | --- |
| 1 | Estrutura em HTML e CSS com duas tarefas fixas | `feature/estrutura-inicial` |
| 2 | Formulário para adicionar tarefa | `feature/formulario-tarefa` |
| 2 | Filtro por status e badges | `feature/filtro-status` |
| 3 | Spinner, validação e ajustes de espaçamento, versão 1.0.0 | `release/v1.0.0` |
| 4 | Tarefas salvas no localStorage, versão 1.0.1 | `hotfix/v1.0.1` |
| 5 | Modo escuro | `feature/dark-mode` |

## Padrão de commit

`feat:` para funcionalidade nova, `fix:` para correção, `style:` para ajuste visual, `docs:` para documentação e `chore:` para manutenção.

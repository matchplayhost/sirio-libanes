# Alterações realizadas

- Removido o item **Dashboard** do menu lateral esquerdo.
- Mantido o menu **Indicadores** como item responsável por dashboards/visões gerenciais.
- A rota inicial `/` agora redireciona para `/planejamento`.
- Removida a aba **Riscos** do módulo Planejamento.
- Adicionada a aba **Controle de Projetos** como segundo item do Planejamento.
- Criado o componente `ControleProjetosTab.jsx`.
- Adicionados cards superiores minimalistas.
- Criada tabela de cadastro/controle de projetos com os cabeçalhos:
  - Nº Projeto
  - Projeto
  - Unidade
  - Complexidade
  - Início Previsto
  - Duração (SLA)
  - Final Planejado
  - Status
  - Ações
- Adicionado scroll vertical na lista de projetos.
- Adicionado bloco explicativo de SLA automático por complexidade.

## Observação
Não foram alterados login, autenticação visual, páginas de financeiro, documentos, fornecedores, obras ou indicadores.

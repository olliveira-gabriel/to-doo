# to-doo

Aplicação de lista de tarefas construída com React, TypeScript e Tailwind CSS.
Projeto desenvolvido durante meus estudos de React.

## Funcionalidades

- Criar, editar e excluir tarefas
- Marcar tarefas como concluídas
- Contador de tarefas criadas e concluídas
- Persistência no `localStorage` — as tarefas continuam lá ao recarregar a página
- Estados de carregamento com skeleton
- Página de showcase dos componentes de UI em `/components`

## Tecnologias

- **React 19** com React Compiler
- **TypeScript**
- **Vite** como build tool
- **Tailwind CSS 4** para estilização
- **React Router** para navegação
- **CVA (class-variance-authority)** para variantes de componentes
- **vite-plugin-svgr** para importar SVGs como componentes

## Como rodar localmente

```bash
# clonar o repositório
git clone https://github.com/olliveira-gabriel/to-doo.git
cd to-doo

# instalar as dependências
npm install

# rodar em modo de desenvolvimento
npm run dev
```

A aplicação ficará disponível em `http://localhost:5173`.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção na pasta `dist` |
| `npm run preview` | Visualiza a build de produção localmente |
| `npm run lint` | Roda o ESLint |

## Estrutura do projeto

```
src/
├── components/       # Componentes de UI reutilizáveis (Button, Card, Input...)
├── core-components/  # Componentes de domínio (TaskItem, TaskList, Header...)
├── contexts/         # Context API — estado global das tarefas
├── hooks/            # Hooks customizados (useTasks, useLocalStorage)
├── models/           # Tipos e interfaces
├── pages/            # Páginas e layout
└── helps/            # Funções utilitárias
```

## Licença

Projeto de estudo, livre para uso.

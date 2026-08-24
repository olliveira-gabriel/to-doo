# to-doo


<img width="1441" height="932" alt="image" src="https://github.com/user-attachments/assets/0a65d7f1-7888-4399-afa1-d10ed154acbd" />



Aplicação de lista de tarefas construída com React 19, TypeScript e Tailwind CSS.

🔗 <a href="https://to-doo-sigma.vercel.app/" target="_blank" rel="noopener noreferrer"><strong>Ver aplicação online</strong></a>

## Sobre o projeto

O to-doo é um gerenciador de tarefas onde é possível criar, editar, concluir e excluir itens, com um resumo do progresso no topo da tela.

Mais do que um CRUD, meu objetivo aqui foi construir uma interface que se comportasse como uma aplicação real conectada a um back-end — mesmo sem back-end nenhum. Toda a persistência acontece no `localStorage` do navegador, mas a camada de dados foi escrita como se fosse uma API: operações assíncronas, estados de carregamento e feedback visual em cada ação.

## Simulação de API e estados de carregamento

Este é o ponto que mais me interessou no projeto.

O `TasksProvider` trata o `localStorage` como se fosse um servidor e adiciona uma latência artificial a cada operação, através de uma função `delay`:

```tsx
// Simula o GET /tasks: o localStorage faz o papel do servidor,
// e o delay faz o papel da latência da rede.
useEffect(() => {
  async function loadTasks() {
    await delay(2000)
    setIsLoadingTasks(false)
  }
  loadTasks()
}, [])
```

O mesmo vale para as escritas: `updateTask` e `deleteTask` são funções `async` que aguardam 1 segundo antes de alterar o estado, imitando um `PUT` e um `DELETE`.

Isso obriga a interface a lidar com o tempo de espera, e é aí que entram os **skeletons**. Em vez de exibir uma tela vazia ou um spinner genérico durante os 2 segundos iniciais, a aplicação renderiza a silhueta do conteúdo que está por vir:

```tsx
{isLoadingTasks
  ? Array.from({ length: 3 }).map((_, index) => (
      <TaskItem key={index} loading task={{ id: index.toString(), title: "" }} />
    ))
  : tasks.map((task) => <TaskItem key={task.id} task={task} />)}
```

O componente `Skeleton` é um bloco com `animate-pulse` e variantes de arredondamento controladas por CVA. Ele não é usado isoladamente: cada componente sabe se desenhar no estado de carregamento — o `TaskItem` recebe uma prop `loading`, e o `Badge` do contador também.

O resultado é uma transição sem "pulos" de layout, porque o esqueleto ocupa exatamente o mesmo espaço do conteúdo final. Durante o carregamento, o botão "Nova Tarefa" fica desabilitado, evitando que o usuário interaja com um estado ainda não resolvido.

## Funcionalidades

- Criar, editar e excluir tarefas
- Marcar tarefas como concluídas
- Contador de tarefas criadas e concluídas, atualizado em tempo real
- Persistência no `localStorage` — as tarefas continuam lá ao recarregar a página
- Skeleton loading na carga inicial e indicadores de progresso nas ações de salvar e excluir
- Bloqueio de ações durante operações em andamento
- Página de showcase dos componentes de UI em `/components`

## Decisões técnicas

**Context API + hook customizado** — o estado das tarefas vive em um `TasksContext`, consumido através de um hook `useTasks` que centraliza a lógica e lança um erro claro se for usado fora do provider. Os componentes não conhecem a implementação, apenas a interface.

**`useLocalStorage` genérico** — um hook tipado com generics (`useLocalStorage<T>`) que encapsula leitura, escrita e o `try/catch` de parse do JSON. A API é idêntica à do `useState`, então é intercambiável com ele.

**CVA para variantes** — os componentes de UI usam `class-variance-authority` para declarar suas variações (tamanho, cor, estado) de forma tipada, em vez de concatenar strings de classe condicionalmente.

**SVGs como componentes** — os ícones são importados via `vite-plugin-svgr` com `?react`, o que permite estilizá-los com Tailwind e passar props normalmente.

**React Compiler** — habilitado no projeto, dispensando memoizações manuais.

## Tecnologias

- React 19 · TypeScript · Vite
- Tailwind CSS 4
- React Router
- class-variance-authority
- vite-plugin-svgr
- ESLint

## Como rodar localmente

```bash
git clone https://github.com/olliveira-gabriel/to-doo.git
cd to-doo
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:5173`.

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção na pasta `dist` |
| `npm run preview` | Visualiza a build de produção localmente |
| `npm run lint` | Roda o ESLint |

## Estrutura

```
src/
├── components/       # UI reutilizável (Button, Card, Input, Skeleton, Badge...)
├── core-components/  # Componentes de domínio (TaskItem, TaskList, TaskSummary)
├── contexts/         # Estado global das tarefas e simulação da API
├── hooks/            # useTasks, useLocalStorage
├── models/           # Tipos e constantes do domínio
├── pages/            # Páginas e layout
└── helps/            # Utilitários (delay, merge de classes)
```

## Deploy

Hospedado na Vercel, com deploy automático a cada push na branch `main`.

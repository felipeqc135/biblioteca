# Biblioteca Digital — Trabalho 02 · PTAC 2

Catálogo digital de uma biblioteca, feito com React + Vite + Tailwind CSS v4 +
shadcn/ui. Não é uma loja: aqui os livros são emprestados, devolvidos e
reservados, como numa biblioteca de verdade.

Aluno: Felipe Quachio Cavalcanti — IFMS, Técnico em Informática 4B
Disciplina: Programação e Tecnologias para Aplicações Cliente 2
(Prof. André Luís Violin)

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/
npm run preview  # serve o build de produção
```

## O que o sistema faz (requisitos funcionais)

- **RF1 — Estrutura e dados separados:** os dados dos livros ficam em
  `src/data/livros.js`, separados dos componentes. São 12 livros de 6 gêneros
  (Romance, Fantasia, Ficção Científica, Mistério, Biografia e História).
- **RF2 — Catálogo:** grade com todos os livros, cada um com capa (bloco de
  cor com o título, sem imagem externa), autor, ano, páginas e gênero.
- **RF3 — Filtro por gênero:** botões de filtro + busca por título ou autor.
- **RF4 — Empréstimos com contador:** cada livro mostra quantos exemplares
  estão disponíveis; o cabeçalho mostra o total de empréstimos ativos, e dá
  para devolver o que foi emprestado.
- **RF5 — Reserva por e-mail:** diálogo de reserva com validação simples de
  e-mail (precisa ter formato `nome@exemplo.com`).
- **RF6 — Consulta de disponibilidade com resposta demorada:** o botão
  "Consultar disponibilidade" mostra um carregamento de ~1,5 s antes de
  responder, simulando a consulta ao sistema da biblioteca.
- **RF7 — Tema claro/escuro:** botão no cabeçalho, com a escolha salva no
  `localStorage` (continua do jeito que estava quando abrir de novo).
- **RF8 — Painel de atividade com useEffect, cleanup e padrão Observer:** o
  painel assina um `eventBus` (`src/lib/eventBus.js`) dentro de um `useEffect`
  e cancela a inscrição no cleanup. Empréstimos, devoluções e reservas
  publicados no eventBus aparecem no painel com a hora.

## Estrutura

```
src/
├── App.jsx                     # tela principal, filtros, empréstimos e tema
├── data/livros.js              # dados dos livros (RF1)
├── lib/
│   ├── utils.js                # cn() do shadcn (clsx + tailwind-merge)
│   └── eventBus.js             # subscribe/emit — padrão Observer (RF8)
├── components/
│   ├── LivroCard.jsx           # cartão do livro: capa, empréstimo, reserva, consulta
│   ├── PainelAtividade.jsx     # painel de atividade (RF8)
│   └── ui/                     # componentes no estilo shadcn/ui
│       ├── button.jsx  card.jsx  badge.jsx  input.jsx  dialog.jsx
└── index.css                   # Tailwind v4 + variáveis de tema (claro/escuro)
```

## Suposições sobre o enunciado

O enunciado completo (Notion, link na tarefa do Moodle) não estava acessível
na hora de montar o projeto, então segui o resumo verificado da tarefa:
React + Vite + Tailwind CSS v4 + shadcn/ui, catálogo com 10+ livros de 5+
gêneros, filtro por gênero, empréstimos com contador, reserva por e-mail,
consulta de disponibilidade com resposta demorada, painel de atividade e tema
claro/escuro (RF1 a RF8). Os componentes de UI foram implementados no estilo
shadcn/ui (com Radix e `class-variance-authority`), sem rodar o CLI do shadcn,
porque o CLI é interativo e não roda em ambiente sem terminal interativo.

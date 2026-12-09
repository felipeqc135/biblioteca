# Biblioteca Digital

Trabalho 02 de Programação e Tecnologias para Aplicações Cliente 2 (PTAC 2) — IFMS.

## Descrição do projeto

Catálogo de livros feito com **React + Vite + Tailwind CSS**, com busca na **API Google Books**. O acervo tem 12 livros em 6 gêneros, com busca por título ou autor, filtro por gênero, empréstimo, devolução, reserva com fila de espera e registro das últimas ações. Os empréstimos ficam salvos no navegador (localStorage).

## Como executar

```bash
npm install
npm run dev
```

Depois abra http://localhost:5173 no navegador.

Para gerar a versão final:

```bash
npm run build
npm run preview
```

## Decisões técnicas

- **React + Vite + Tailwind CSS**: o professor pediu `npm run dev`, então o projeto é Vite com React e Tailwind.
- **Sem back-end**: não há servidor nem banco de dados. Os empréstimos, as reservas e o Registro ficam salvos no navegador, no `localStorage`, com a chave `biblioteca-digital-estado-v1`. Fechar e abrir o site mantém tudo.
- **LivroCard separado** (`src/components/LivroCard.jsx`): o card é um componente usado 12 vezes, para não repetir o mesmo código para cada livro.
- **Dados separados do visual**: os 12 livros ficam em `src/livros.js`, e o `App.jsx` só lê a lista e mostra os cards.
- **Capas reais da Open Library**: cada livro tem o link da capa de verdade, com as iniciais do título como fallback se a imagem falhar.
- **Busca sem acento**: a função `normalizar` deixa tudo minúsculo e tira os acentos, então "joao" acha "João" e "lusiadas" acha "Os Lusíadas".
- **Registro com no máximo 15 entradas**: quando entra a 16ª ação, a mais antiga sai.
- **Tema escuro moderno**: fundo escuro, violeta só no botão principal e no filtro ativo, sem ano e sem páginas nos cards.

## RF7 — Event Loop

A busca do Google Books usa o Event Loop do JavaScript. A função `buscarGoogleBooks` é `async` e faz `await fetch(...)`: o pedido vai para a API e o JavaScript não trava esperando — a tela continua respondendo e mostra os quadradinhos cinzas (skeleton) enquanto carrega. Quando a resposta chega, o Event Loop coloca a continuação para rodar: o código transforma cada resultado em título, autores, capa, sinopse e link e atualiza os estados da tela. Se a API falhar, o `catch` bota o status em `erro` e mostra a mensagem, sem derrubar o resto do site — o acervo local continua funcionando.

## Observer

No projeto, o padrão Observer aparece no React: o `useEffect` fica observando o `estado` (emprestados, reservas e registro). Toda vez que o estado muda — emprestar, devolver, reservar — o efeito é avisado e salva tudo no `localStorage`. A tela também reage à mesma mudança e mostra os números atualizados.

```mermaid
flowchart LR
    E[estado\nemprestados, reservas, registro] -->|muda| U[useEffect\nobservador]
    U -->|salva| L[localStorage\nbiblioteca-digital-estado-v1]
    E -->|muda| T[Tela\ncards, fila, Registro]
```

Quando o site abre, o `carregarEstado` lê o que estava guardado e devolve o estado de antes.

## Capturas

### Versão desktop

![Versão desktop](captura-desktop.png)

### Versão mobile

![Versão mobile](captura-mobile.jpg)

### Tema escuro

![Tema escuro](captura-tema-escuro.png)

## Commits

Principais commits do projeto (histórico completo no GitHub — 53 commits):

| Data | Commit | Mensagem |
| --- | --- | --- |
| 09/12/2026 | `00af0bfd` | Simplifica o CSS: tira o -webkit-line-clamp, os seletores :first-child/:first-of-type, o .busca duplicado e 2 variaveis; mesmo visual |
| 08/12/2026 | `7846ad67` | adicionar capas reais dos livros (Open Library) |
| 08/12/2026 | `512cdee3` | suavizar visual: cores neutras e menos informação nos cards |
| 08/12/2026 | `1cb8d224` | nova versão: Biblioteca Digital com React + Vite + Tailwind + Google Books |
| 08/12/2026 | `218a8abd` | correção: botões do card quebram de linha quando são 3 |
| 08/12/2026 | `0f590267` | nova versão: Biblioteca Digital simples, tema moderno escuro |
| 05/12/2026 | `60ff7f8d` | redesign: cara de biblioteca de verdade — novo acervo, estante de madeira, papel creme e Livro de Registro |
| 05/12/2026 | `c998153b` | feat: Biblioteca Digital refeita do zero (React + Vite + Tailwind v4 + shadcn/ui) |
| 02/12/2026 | `569c983f` | feat: personaliza nome da biblioteca |
| 02/12/2026 | `4a74113a` | chore: projeto Vite com React e Tailwind |
| 02/12/2026 | `424a4aa6` | Initial commit |

Entre eles há commits de limpeza, removendo arquivos das versões antigas.

## Autor

**Felipe Quachio Cavalcanti** — Técnico em Informática (4B), IFMS.

Trabalho 02 de Programação e Tecnologias para Aplicações Cliente 2 (PTAC 2), professor André Luís Violin.

GitHub: [@felipeqc135](https://github.com/felipeqc135)

# Biblioteca Digital

Site simples de uma biblioteca digital, feito com HTML, CSS e JavaScript puro,
sem framework e sem build.

## Como abrir

Basta abrir o arquivo `index.html` no navegador. Também dá para rodar um
servidor local na pasta e acessar `http://localhost:8000`:

```bash
python3 -m http.server 8000
```

## O que o site faz

- **Buscar** livros por título ou autor.
- **Filtrar** por gênero (Romance, Distopia, Suspense, Poesia, Biografia, Fantasia).
- **Emprestar** um livro quando há exemplares disponíveis.
- **Devolver** um livro emprestado.
- **Reservar** um livro que está todo emprestado, entrando na **fila de espera**.
  Quando o livro é devolvido, ele fica reservado para a primeira pessoa da fila.
- **Registro** com as últimas ações feitas na biblioteca.
- Os empréstimos, reservas e o registro ficam salvos no navegador
  (localStorage), então continuam lá ao recarregar a página.

## Arquivos

- `index.html` — estrutura da página.
- `style.css` — visual moderno escuro.
- `livros.js` — dados do acervo (12 livros, 6 gêneros).
- `app.js` — busca, filtro, empréstimo, devolução, reserva e registro.

## Acervo

12 livros: Torto Arado, Vidas Secas, Admirável Mundo Novo, Fahrenheit 451,
A Paciente Silenciosa, Um Corpo na Biblioteca, Morte e Vida Severina,
Os Lusíadas, Longo Caminho para a Liberdade, Minha História,
A Biblioteca da Meia-Noite e Coraline.

Trabalho de Programação e Tecnologias para Aplicações Cliente 2 (PTAC 2) — IFMS.

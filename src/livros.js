// Dados do acervo da Biblioteca Digital.
// Cada livro tem id, título, autor, gênero, ano, páginas,
// cor da capa e quantidade de exemplares.

export const GENEROS = [
  "Romance",
  "Distopia",
  "Suspense",
  "Poesia",
  "Biografia",
  "Fantasia",
];

export const LIVROS = [
  { id: 1, titulo: "Torto Arado", autor: "Itamar Vieira Junior", genero: "Romance", ano: 2019, paginas: 264, cor: "#7c2d12", exemplares: 3 },
  { id: 2, titulo: "Vidas Secas", autor: "Graciliano Ramos", genero: "Romance", ano: 1938, paginas: 176, cor: "#92400e", exemplares: 2 },
  { id: 3, titulo: "Admirável Mundo Novo", autor: "Aldous Huxley", genero: "Distopia", ano: 1932, paginas: 288, cor: "#1e3a5f", exemplares: 3 },
  { id: 4, titulo: "Fahrenheit 451", autor: "Ray Bradbury", genero: "Distopia", ano: 1953, paginas: 256, cor: "#991b1b", exemplares: 2 },
  { id: 5, titulo: "A Paciente Silenciosa", autor: "Alex Michaelides", genero: "Suspense", ano: 2019, paginas: 352, cor: "#312e81", exemplares: 4 },
  { id: 6, titulo: "Um Corpo na Biblioteca", autor: "Agatha Christie", genero: "Suspense", ano: 1942, paginas: 272, cor: "#4c0519", exemplares: 3 },
  { id: 7, titulo: "Morte e Vida Severina", autor: "João Cabral de Melo Neto", genero: "Poesia", ano: 1955, paginas: 112, cor: "#365314", exemplares: 2 },
  { id: 8, titulo: "Os Lusíadas", autor: "Luís de Camões", genero: "Poesia", ano: 1572, paginas: 432, cor: "#78350f", exemplares: 3 },
  { id: 9, titulo: "Longo Caminho para a Liberdade", autor: "Nelson Mandela", genero: "Biografia", ano: 1994, paginas: 688, cor: "#134e4a", exemplares: 2 },
  { id: 10, titulo: "Minha História", autor: "Michelle Obama", genero: "Biografia", ano: 2018, paginas: 448, cor: "#581c87", exemplares: 3 },
  { id: 11, titulo: "A Biblioteca da Meia-Noite", autor: "Matt Haig", genero: "Fantasia", ano: 2020, paginas: 308, cor: "#0f766e", exemplares: 4 },
  { id: 12, titulo: "Coraline", autor: "Neil Gaiman", genero: "Fantasia", ano: 2002, paginas: 208, cor: "#1e293b", exemplares: 2 },
];

// Iniciais do título para desenhar a capa do livro.
export function iniciais(titulo) {
  return titulo
    .split(" ")
    .filter((palavra) => palavra.length > 2)
    .slice(0, 2)
    .map((palavra) => palavra[0])
    .join("")
    .toUpperCase();
}

// Remove acentos para a busca funcionar com ou sem acento.
export function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

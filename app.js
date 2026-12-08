// Biblioteca Digital — busca, filtro, empréstimo, devolução,
// reserva com fila de espera e registro de ações.
// Os empréstimos e reservas ficam salvos no navegador (localStorage).

const CHAVE = "biblioteca-digital-estado-v1";

let estado = carregar();
let busca = "";
let generoAtivo = "Todos";

// ---------- estado salvo ----------

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (salvo && salvo.emprestados && salvo.reservas && salvo.registro) {
      return salvo;
    }
  } catch (e) {}
  return { emprestados: {}, reservas: {}, registro: [] };
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(estado));
}

// ---------- ajuda ----------

function nomeLeitor() {
  const nome = document.getElementById("nome").value.trim();
  return nome === "" ? "Leitor" : nome;
}

function buscarLivro(id) {
  return LIVROS.find((livro) => livro.id === id);
}

function emprestadosDe(livro) {
  return estado.emprestados[livro.id] || 0;
}

function disponiveis(livro) {
  return livro.exemplares - emprestadosDe(livro);
}

function filaDe(livro) {
  return estado.reservas[livro.id] || [];
}

function iniciais(titulo) {
  return titulo
    .split(" ")
    .filter((palavra) => palavra.length > 2)
    .slice(0, 2)
    .map((palavra) => palavra[0])
    .join("")
    .toUpperCase();
}

// Remove acentos para a busca funcionar com ou sem acento.
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function registrar(texto) {
  estado.registro.unshift({
    texto: texto,
    hora: new Date().toLocaleString("pt-BR"),
  });
  estado.registro = estado.registro.slice(0, 15);
}

// ---------- ações ----------

function emprestar(id) {
  const livro = buscarLivro(id);
  if (disponiveis(livro) <= 0) return;
  estado.emprestados[id] = emprestadosDe(livro) + 1;
  registrar(nomeLeitor() + ' pegou "' + livro.titulo + '" emprestado.');
  salvar();
  renderizar();
}

function devolver(id) {
  const livro = buscarLivro(id);
  if (emprestadosDe(livro) <= 0) return;
  estado.emprestados[id] = emprestadosDe(livro) - 1;
  let texto = '"' + livro.titulo + '" foi devolvido.';
  const fila = filaDe(livro);
  if (fila.length > 0) {
    const proximo = fila.shift();
    texto += " Agora o livro está reservado para " + proximo + " (primeiro da fila).";
  }
  registrar(texto);
  salvar();
  renderizar();
}

function reservar(id) {
  const livro = buscarLivro(id);
  const nome = nomeLeitor();
  const fila = filaDe(livro);
  if (fila.includes(nome)) {
    alert("Você já está na fila de espera desse livro.");
    return;
  }
  fila.push(nome);
  estado.reservas[id] = fila;
  registrar(
    nome + ' entrou na fila de espera de "' + livro.titulo + '" (posição ' + fila.length + ")."
  );
  salvar();
  renderizar();
}

function cancelarReserva(id, nome) {
  const livro = buscarLivro(id);
  estado.reservas[id] = filaDe(livro).filter((n) => n !== nome);
  registrar(nome + ' saiu da fila de espera de "' + livro.titulo + '".');
  salvar();
  renderizar();
}

// ---------- desenho da tela ----------

function renderizarContadores() {
  const totalDisponiveis = LIVROS.reduce((soma, livro) => soma + disponiveis(livro), 0);
  const totalEmprestados = LIVROS.reduce((soma, livro) => soma + emprestadosDe(livro), 0);
  document.getElementById("total-livros").textContent = LIVROS.length;
  document.getElementById("total-disponiveis").textContent = totalDisponiveis;
  document.getElementById("total-emprestados").textContent = totalEmprestados;
}

function renderizarGeneros() {
  const area = document.getElementById("generos");
  area.innerHTML = "";
  ["Todos"].concat(GENEROS).forEach((genero) => {
    const botao = document.createElement("button");
    botao.className = "chip" + (genero === generoAtivo ? " ativo" : "");
    botao.textContent = genero;
    botao.addEventListener("click", () => {
      generoAtivo = genero;
      renderizar();
    });
    area.appendChild(botao);
  });
}

function renderizarLivros() {
  const area = document.getElementById("livros");
  area.innerHTML = "";

  const filtrados = LIVROS.filter((livro) => {
    const porGenero = generoAtivo === "Todos" || livro.genero === generoAtivo;
    const termo = normalizar(busca);
    const porBusca =
      termo === "" ||
      normalizar(livro.titulo).includes(termo) ||
      normalizar(livro.autor).includes(termo);
    return porGenero && porBusca;
  });

  document.getElementById("vazio").hidden = filtrados.length > 0;

  filtrados.forEach((livro) => {
    const disp = disponiveis(livro);
    const fila = filaDe(livro);

    const card = document.createElement("article");
    card.className = "card";

    const capa = document.createElement("div");
    capa.className = "capa";
    capa.style.background = "linear-gradient(135deg, " + livro.cor + ", #161b22)";
    capa.textContent = iniciais(livro.titulo);
    card.appendChild(capa);

    const corpo = document.createElement("div");
    corpo.className = "corpo";

    const titulo = document.createElement("h3");
    titulo.textContent = livro.titulo;
    corpo.appendChild(titulo);

    const autor = document.createElement("p");
    autor.className = "autor";
    autor.textContent = livro.autor;
    corpo.appendChild(autor);

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = livro.genero;
    corpo.appendChild(etiqueta);

    const detalhes = document.createElement("p");
    detalhes.className = "detalhes";
    detalhes.textContent = livro.ano + " · " + livro.paginas + " páginas";
    corpo.appendChild(detalhes);

    const status = document.createElement("p");
    status.className = "status " + (disp > 0 ? "disponivel" : "esgotado");
    status.textContent =
      disp > 0
        ? disp + " de " + livro.exemplares + " disponíveis"
        : "Todos emprestados" + (fila.length > 0 ? " · " + fila.length + " na fila" : "");
    corpo.appendChild(status);

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoEmprestar = document.createElement("button");
    botaoEmprestar.className = "btn btn-primario";
    botaoEmprestar.textContent = "Emprestar";
    botaoEmprestar.disabled = disp <= 0;
    botaoEmprestar.addEventListener("click", () => emprestar(livro.id));
    acoes.appendChild(botaoEmprestar);

    if (disp <= 0) {
      const botaoReservar = document.createElement("button");
      botaoReservar.className = "btn btn-fantasma";
      botaoReservar.textContent = "Reservar";
      botaoReservar.addEventListener("click", () => reservar(livro.id));
      acoes.appendChild(botaoReservar);
    }

    if (emprestadosDe(livro) > 0) {
      const botaoDevolver = document.createElement("button");
      botaoDevolver.className = "btn btn-fantasma";
      botaoDevolver.textContent = "Devolver";
      botaoDevolver.addEventListener("click", () => devolver(livro.id));
      acoes.appendChild(botaoDevolver);
    }

    corpo.appendChild(acoes);
    card.appendChild(corpo);
    area.appendChild(card);
  });
}

function renderizarFila() {
  const secao = document.getElementById("fila-secao");
  const area = document.getElementById("fila");
  area.innerHTML = "";

  const comFila = LIVROS.filter((livro) => filaDe(livro).length > 0);
  secao.hidden = comFila.length === 0;

  comFila.forEach((livro) => {
    const item = document.createElement("div");
    item.className = "fila-item";

    const nomes = document.createElement("p");
    nomes.className = "fila-nomes";
    nomes.innerHTML =
      "<b>" + livro.titulo + "</b> — " +
      filaDe(livro)
        .map((nome, i) => i + 1 + "º " + nome)
        .join(" · ");
    item.appendChild(nomes);

    const botao = document.createElement("button");
    botao.className = "btn-pequeno";
    botao.textContent = "Cancelar minha reserva";
    botao.addEventListener("click", () => cancelarReserva(livro.id, nomeLeitor()));
    item.appendChild(botao);

    area.appendChild(item);
  });
}

function renderizarRegistro() {
  const lista = document.getElementById("registro");
  lista.innerHTML = "";

  if (estado.registro.length === 0) {
    const item = document.createElement("li");
    item.innerHTML = '<span class="nada">Nenhuma ação registrada ainda.</span>';
    lista.appendChild(item);
    return;
  }

  estado.registro.forEach((acao) => {
    const item = document.createElement("li");
    const tempo = document.createElement("time");
    tempo.textContent = acao.hora;
    const texto = document.createElement("span");
    texto.textContent = acao.texto;
    item.appendChild(texto);
    item.appendChild(tempo);
    lista.appendChild(item);
  });
}

function renderizar() {
  renderizarContadores();
  renderizarGeneros();
  renderizarLivros();
  renderizarFila();
  renderizarRegistro();
}

// ---------- início ----------

document.getElementById("busca").addEventListener("input", (evento) => {
  busca = evento.target.value;
  renderizarLivros();
});

renderizar();

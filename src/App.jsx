// Biblioteca Digital — React + Vite + Tailwind + API Google Books.
// Acervo local de 12 livros com busca, filtro, empréstimo, devolução,
// reserva com fila de espera e registro. Tudo salvo no navegador
// (localStorage). A busca na Google Books é separada e nunca quebra
// o acervo: se a API falhar, só essa seção mostra o erro.
import { useEffect, useMemo, useState } from "react";
import { GENEROS, LIVROS, normalizar } from "./livros.js";
import LivroCard from "./components/LivroCard.jsx";

const CHAVE = "biblioteca-digital-estado-v1";

function carregarEstado() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (salvo && salvo.emprestados && salvo.reservas && salvo.registro) {
      return salvo;
    }
  } catch (e) {
    // Se o que estava salvo estiver corrompido, começa do zero.
  }
  return { emprestados: {}, reservas: {}, registro: [] };
}

export default function App() {
  const [estado, setEstado] = useState(carregarEstado);
  const [nome, setNome] = useState("");
  const [busca, setBusca] = useState("");
  const [generoAtivo, setGeneroAtivo] = useState("Todos");

  // Busca na Google Books (seção separada do acervo local).
  const [termoGoogle, setTermoGoogle] = useState("");
  const [statusGoogle, setStatusGoogle] = useState("inicial"); // inicial | carregando | ok | vazio | erro
  const [resultadosGoogle, setResultadosGoogle] = useState([]);
  const [livroSelecionado, setLivroSelecionado] = useState(null);

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  }, [estado]);

  const nomeLeitor = nome.trim() === "" ? "Leitor" : nome.trim();
  const emprestadosDe = (livro) => estado.emprestados[livro.id] || 0;
  const disponiveisDe = (livro) => livro.exemplares - emprestadosDe(livro);
  const filaDe = (livro) => estado.reservas[livro.id] || [];

  const totalDisponiveis = LIVROS.reduce((soma, livro) => soma + disponiveisDe(livro), 0);
  const totalEmprestados = LIVROS.reduce((soma, livro) => soma + emprestadosDe(livro), 0);

  const filtrados = useMemo(() => {
    const termo = normalizar(busca);
    return LIVROS.filter((livro) => {
      const porGenero = generoAtivo === "Todos" || livro.genero === generoAtivo;
      const porBusca =
        termo === "" ||
        normalizar(livro.titulo).includes(termo) ||
        normalizar(livro.autor).includes(termo);
      return porGenero && porBusca;
    });
  }, [busca, generoAtivo]);

  function registrar(texto) {
    setEstado((atual) => ({
      ...atual,
      registro: [
        { texto, hora: new Date().toLocaleString("pt-BR") },
        ...atual.registro,
      ].slice(0, 15),
    }));
  }

  function emprestar(id) {
    const livro = LIVROS.find((l) => l.id === id);
    if (!livro || disponiveisDe(livro) <= 0) return;
    setEstado((atual) => ({
      ...atual,
      emprestados: { ...atual.emprestados, [id]: (atual.emprestados[id] || 0) + 1 },
    }));
    registrar(`${nomeLeitor} pegou "${livro.titulo}" emprestado.`);
  }

  function devolver(id) {
    const livro = LIVROS.find((l) => l.id === id);
    if (!livro || emprestadosDe(livro) <= 0) return;
    const fila = filaDe(livro);
    let texto = `"${livro.titulo}" foi devolvido.`;
    const novaFila = [...fila];
    if (novaFila.length > 0) {
      const proximo = novaFila.shift();
      texto += ` Agora o livro está reservado para ${proximo} (primeiro da fila).`;
    }
    setEstado((atual) => ({
      ...atual,
      emprestados: { ...atual.emprestados, [id]: atual.emprestados[id] - 1 },
      reservas: { ...atual.reservas, [id]: novaFila },
    }));
    registrar(texto);
  }

  function reservar(id) {
    const livro = LIVROS.find((l) => l.id === id);
    if (!livro) return;
    const fila = filaDe(livro);
    if (fila.includes(nomeLeitor)) {
      alert("Você já está na fila de espera desse livro.");
      return;
    }
    setEstado((atual) => ({
      ...atual,
      reservas: { ...atual.reservas, [id]: [...fila, nomeLeitor] },
    }));
    registrar(
      `${nomeLeitor} entrou na fila de espera de "${livro.titulo}" (posição ${fila.length + 1}).`
    );
  }

  function cancelarReserva(id) {
    const livro = LIVROS.find((l) => l.id === id);
    if (!livro) return;
    setEstado((atual) => ({
      ...atual,
      reservas: {
        ...atual.reservas,
        [id]: filaDe(livro).filter((n) => n !== nomeLeitor),
      },
    }));
    registrar(`${nomeLeitor} saiu da fila de espera de "${livro.titulo}".`);
  }

  async function buscarGoogleBooks(evento) {
    evento.preventDefault();
    const termo = termoGoogle.trim();
    if (termo === "") return;
    setStatusGoogle("carregando");
    setResultadosGoogle([]);
    try {
      const resposta = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(
          termo
        )}&maxResults=12`
      );
      if (!resposta.ok) throw new Error("Google Books respondeu com erro");
      const dados = await resposta.json();
      const livros = (dados.items || []).map((item) => ({
        id: item.id,
        titulo: item.volumeInfo.title || "Sem título",
        autores: (item.volumeInfo.authors || ["Autor desconhecido"]).join(", "),
        capa: item.volumeInfo.imageLinks?.thumbnail || null,
        sinopse: item.volumeInfo.description || "Sem sinopse disponível.",
        link: item.volumeInfo.infoLink || "https://books.google.com",
      }));
      setResultadosGoogle(livros);
      setStatusGoogle(livros.length === 0 ? "vazio" : "ok");
    } catch (e) {
      setStatusGoogle("erro");
    }
  }

  const livrosComFila = LIVROS.filter((livro) => filaDe(livro).length > 0);

  return (
    <>
      <header className="topo">
        <div className="marca">
          <div className="logo">B</div>
          <div>
            <h1>Biblioteca Digital</h1>
            <p>Acervo, empréstimos e reservas em um só lugar.</p>
          </div>
        </div>
        <div className="leitor">
          <label htmlFor="nome">Seu nome</label>
          <input
            id="nome"
            type="text"
            placeholder="Digite seu nome"
            autoComplete="off"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>
      </header>

      <div className="contadores">
        <div className="contador">
          <strong>{LIVROS.length}</strong>
          <span>livros no acervo</span>
        </div>
        <div className="contador">
          <strong>{totalDisponiveis}</strong>
          <span>exemplares disponíveis</span>
        </div>
        <div className="contador">
          <strong>{totalEmprestados}</strong>
          <span>emprestados agora</span>
        </div>
      </div>

      <main>
        {/* Acervo local */}
        <section className="ferramentas">
          <input
            className="busca"
            type="search"
            placeholder="Buscar por título ou autor..."
            autoComplete="off"
            aria-label="Buscar no acervo por título ou autor"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <div className="chips">
            {["Todos", ...GENEROS].map((genero) => (
              <button
                key={genero}
                type="button"
                className={`chip${genero === generoAtivo ? " ativo" : ""}`}
                onClick={() => setGeneroAtivo(genero)}
              >
                {genero}
              </button>
            ))}
          </div>
        </section>

        {filtrados.length === 0 ? (
          <p className="vazio">Nenhum livro encontrado com essa busca.</p>
        ) : (
          <section className="grade" aria-label="Livros do acervo">
            {filtrados.map((livro) => (
              <LivroCard
                key={livro.id}
                livro={livro}
                disponiveis={disponiveisDe(livro)}
                emprestados={emprestadosDe(livro)}
                fila={filaDe(livro)}
                onEmprestar={emprestar}
                onDevolver={devolver}
                onReservar={reservar}
              />
            ))}
          </section>
        )}

        {livrosComFila.length > 0 && (
          <section className="painel">
            <h2>Fila de espera</h2>
            <p className="descricao">
              Quem está esperando um livro que está emprestado no momento.
            </p>
            {livrosComFila.map((livro) => (
              <div key={livro.id} className="fila-item">
                <p className="fila-nomes">
                  <b>{livro.titulo}</b> —{" "}
                  {filaDe(livro)
                    .map((n, i) => `${i + 1}º ${n}`)
                    .join(" · ")}
                </p>
                <button
                  type="button"
                  className="btn-pequeno"
                  onClick={() => cancelarReserva(livro.id)}
                >
                  Cancelar minha reserva
                </button>
              </div>
            ))}
          </section>
        )}

        {/* Busca na Google Books */}
        <section className="painel">
          <h2>Buscar livros na Google Books</h2>
          <p className="descricao">
            Pesquise qualquer livro por título e veja a capa, a sinopse e o
            link para ler na Google Books.
          </p>
          <form className="busca-google" onSubmit={buscarGoogleBooks}>
            <input
              className="busca"
              type="search"
              placeholder="Ex.: Dom Casmurro"
              autoComplete="off"
              aria-label="Buscar livros na Google Books por título"
              value={termoGoogle}
              onChange={(e) => setTermoGoogle(e.target.value)}
            />
            <button type="submit" className="btn btn-primario">
              Buscar
            </button>
          </form>

          {statusGoogle === "inicial" && (
            <p className="vazio">
              Digite um título acima para pesquisar livros na Google Books.
            </p>
          )}

          {statusGoogle === "carregando" && (
            <div className="grade" style={{ marginTop: 16 }}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="esqueleto" aria-label="Carregando" />
              ))}
            </div>
          )}

          {statusGoogle === "vazio" && (
            <p className="vazio">Nenhum livro encontrado.</p>
          )}

          {statusGoogle === "erro" && (
            <p className="vazio">
              Não foi possível buscar na Google Books agora. Tente de novo mais
              tarde — o acervo da biblioteca continua funcionando.
            </p>
          )}

          {statusGoogle === "ok" && (
            <div className="grade" style={{ marginTop: 16 }}>
              {resultadosGoogle.map((livro) => (
                <article key={livro.id} className="card">
                  <div className={`capa${livro.capa ? "" : " sem-imagem"}`}>
                    {livro.capa ? (
                      <img src={livro.capa} alt={`Capa de ${livro.titulo}`} />
                    ) : (
                      "Sem imagem"
                    )}
                  </div>
                  <div className="corpo">
                    <h3>{livro.titulo}</h3>
                    <p className="autor">{livro.autores}</p>
                    <div className="acoes">
                      <button
                        type="button"
                        className="btn btn-primario"
                        onClick={() => setLivroSelecionado(livro)}
                        aria-label={`Ver detalhes de ${livro.titulo}`}
                      >
                        Detalhes
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="painel">
          <h2>Registro</h2>
          <p className="descricao">Últimas ações feitas na biblioteca.</p>
          <ul className="registro">
            {estado.registro.length === 0 ? (
              <li>
                <span className="nada">Nenhuma ação registrada ainda.</span>
              </li>
            ) : (
              estado.registro.map((acao, i) => (
                <li key={i}>
                  <span>{acao.texto}</span>
                  <time>{acao.hora}</time>
                </li>
              ))
            )}
          </ul>
        </section>
      </main>

      <footer>
        <p>
          Biblioteca Digital — Trabalho de Programação e Tecnologias para
          Aplicações Cliente 2 (PTAC 2) — IFMS
        </p>
      </footer>

      {/* Modal com detalhes do livro da Google Books */}
      {livroSelecionado && (
        <div
          className="modal-fundo"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalhes de ${livroSelecionado.titulo}`}
          onClick={() => setLivroSelecionado(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-fechar"
              aria-label="Fechar detalhes"
              onClick={() => setLivroSelecionado(null)}
            >
              ✕
            </button>
            {livroSelecionado.capa && (
              <img
                className="modal-capa"
                src={livroSelecionado.capa}
                alt={`Capa de ${livroSelecionado.titulo}`}
              />
            )}
            <h2>{livroSelecionado.titulo}</h2>
            <p className="autor">{livroSelecionado.autores}</p>
            <p className="sinopse">{livroSelecionado.sinopse}</p>
            <a
              className="btn btn-primario"
              style={{ display: "inline-block", textDecoration: "none" }}
              href={livroSelecionado.link}
              target="_blank"
              rel="noreferrer"
            >
              Ler na Google Books
            </a>
          </div>
        </div>
      )}
    </>
  );
}

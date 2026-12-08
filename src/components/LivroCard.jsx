// Card de um livro do acervo: capa, dados, status e ações
// (emprestar, devolver e reservar quando esgotado).
import { iniciais } from "../livros.js";

export default function LivroCard({
  livro,
  disponiveis,
  emprestados,
  fila,
  onEmprestar,
  onDevolver,
  onReservar,
}) {
  const esgotado = disponiveis <= 0;

  return (
    <article className="card">
      <div
        className="capa"
        style={{ background: `linear-gradient(135deg, ${livro.cor}, #161b22)` }}
      >
        {iniciais(livro.titulo)}
      </div>

      <div className="corpo">
        <h3>{livro.titulo}</h3>
        <p className="autor">{livro.autor}</p>
        <span className="etiqueta">{livro.genero}</span>
        <p className="detalhes">
          {livro.ano} · {livro.paginas} páginas
        </p>

        <p className={`status ${esgotado ? "esgotado" : "disponivel"}`}>
          {esgotado
            ? `Todos emprestados${fila.length > 0 ? ` · ${fila.length} na fila` : ""}`
            : `${disponiveis} de ${livro.exemplares} disponíveis`}
        </p>

        <div className="acoes">
          <button
            type="button"
            className="btn btn-primario"
            disabled={esgotado}
            onClick={() => onEmprestar(livro.id)}
            aria-label={`Emprestar ${livro.titulo}`}
          >
            Emprestar
          </button>

          {esgotado && (
            <button
              type="button"
              className="btn btn-fantasma"
              onClick={() => onReservar(livro.id)}
              aria-label={`Reservar ${livro.titulo}`}
            >
              Reservar
            </button>
          )}

          {emprestados > 0 && (
            <button
              type="button"
              className="btn btn-fantasma"
              onClick={() => onDevolver(livro.id)}
              aria-label={`Devolver ${livro.titulo}`}
            >
              Devolver
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

// Card de um livro do acervo: capa com a imagem de verdade (ou as
// iniciais se a imagem falhar), dados essenciais e ações
// (emprestar, devolver e reservar quando esgotado).
import { useState } from "react";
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
  const [semImagem, setSemImagem] = useState(false);

  return (
    <article className="card">
      <div className="capa">
        {semImagem || !livro.capa ? (
          iniciais(livro.titulo)
        ) : (
          <img
            src={livro.capa}
            alt={`Capa de ${livro.titulo}`}
            loading="lazy"
            onError={() => setSemImagem(true)}
          />
        )}
      </div>

      <div className="corpo">
        <h3>{livro.titulo}</h3>
        <p className="autor">{livro.autor}</p>
        <span className="etiqueta">{livro.genero}</span>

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

import { genres } from "@/data/books";

// O gênero ativo vem do App por props (lifting state up)
export default function FilterBar({ generoAtivo, onSelecionarGenero }) {
  const opcoes = ["Todos", ...genres];

  return (
    <nav className="flex flex-wrap gap-2">
      {opcoes.map((genero) => {
        const ativo = genero === generoAtivo;
        return (
          <button
            key={genero}
            type="button"
            aria-pressed={ativo}
            onClick={() => onSelecionarGenero(genero)}
            className={`rounded border px-3 py-1 text-sm hover:bg-emerald-100 focus:ring-2 focus:ring-emerald-600 dark:hover:bg-emerald-900 ${
              ativo
                ? "bg-emerald-800 text-white hover:bg-emerald-800 dark:bg-emerald-400 dark:text-black dark:hover:bg-emerald-400"
                : "bg-white text-black dark:bg-stone-800 dark:text-white"
            }`}
          >
            {genero}
          </button>
        );
      })}
    </nav>
  );
}

import { genres } from "@/data/books";

// O estado do gênero NÃO vive aqui: vem do App por props (lifting state up)
export default function FilterBar({ generoAtivo, onSelecionarGenero }) {
  const opcoes = ["Todos", ...genres];

  return (
    <nav aria-label="Filtrar por gênero" className="flex flex-wrap gap-2">
      {opcoes.map((genero) => {
        const ativo = genero === generoAtivo;
        return (
          <button
            key={genero}
            type="button"
            aria-pressed={ativo}
            onClick={() => onSelecionarGenero(genero)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors hover:bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:hover:bg-emerald-900 ${
              ativo
                ? "border-emerald-800 bg-emerald-800 text-white hover:bg-emerald-800 dark:border-emerald-400 dark:bg-emerald-400 dark:text-stone-900 dark:hover:bg-emerald-400"
                : "border-stone-300 bg-white text-stone-800 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-100"
            }`}
          >
            {genero}
          </button>
        );
      })}
    </nav>
  );
}

import { Button } from "@/components/ui/button";

export default function Header({ totalEmprestimos, temaEscuro, onAlternarTema }) {
  return (
    <header className="border-b border-stone-300 bg-emerald-900 text-emerald-50 dark:border-stone-700 dark:bg-emerald-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4">
        <div>
          <h1 className="font-serif text-xl font-bold sm:text-2xl">Biblioteca Aurora</h1>
          {/* Texto de apoio some no celular */}
          <span className="hidden text-sm text-emerald-200 sm:inline">
            Escolha um livro, leve para casa.
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-900">
            {`Empréstimos (${totalEmprestimos})`}
          </span>
          <Button
            variant="secondary"
            onClick={onAlternarTema}
            className="hover:bg-amber-200 focus:ring-2 focus:ring-amber-400"
          >
            {temaEscuro ? "Tema claro" : "Tema escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}

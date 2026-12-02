import { Button } from "@/components/ui/button";

export default function Header({ totalEmprestimos, temaEscuro, onAlternarTema }) {
  return (
    <header className="bg-emerald-900 text-white dark:bg-emerald-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4">
        <div>
          <h1 className="text-xl font-bold">Biblioteca Central</h1>
          {/* Some no celular */}
          <span className="hidden text-sm sm:inline">Escolha um livro, leve para casa.</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold">{`Empréstimos (${totalEmprestimos})`}</span>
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

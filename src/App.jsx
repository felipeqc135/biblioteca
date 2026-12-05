import { useEffect, useState } from "react";
import { BookMarked, Moon, Sun, Library } from "lucide-react";
import { livros, GENEROS } from "./data/livros";
import { emit } from "./lib/eventBus";
import LivroCard from "./components/LivroCard";
import PainelAtividade from "./components/PainelAtividade";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";

export default function App() {
  // Tema claro/escuro (RF7): salvo no localStorage e aplicado na classe
  // "dark" do <html>, que é o que o Tailwind v4 usa para o modo escuro.
  const [temaEscuro, setTemaEscuro] = useState(
    () => localStorage.getItem("biblioteca-tema") === "escuro"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", temaEscuro);
    localStorage.setItem(
      "biblioteca-tema",
      temaEscuro ? "escuro" : "claro"
    );
  }, [temaEscuro]);

  // Filtro por gênero (RF3) e busca por título/autor.
  const [genero, setGenero] = useState("Todos");
  const [busca, setBusca] = useState("");

  // Empréstimos (RF4): quantos exemplares de cada livro estão emprestados.
  const [emprestados, setEmprestados] = useState({});
  const totalEmprestimos = Object.values(emprestados).reduce(
    (soma, qtd) => soma + qtd,
    0
  );

  function emprestar(livro) {
    setEmprestados((atuais) => ({
      ...atuais,
      [livro.id]: (atuais[livro.id] ?? 0) + 1,
    }));
    emit("atividade", {
      tipo: "emprestimo",
      texto: `Empréstimo de “${livro.titulo}” (${livro.autor}).`,
    });
  }

  function devolver(livro) {
    setEmprestados((atuais) => ({
      ...atuais,
      [livro.id]: Math.max((atuais[livro.id] ?? 0) - 1, 0),
    }));
    emit("atividade", {
      tipo: "devolucao",
      texto: `Devolução de “${livro.titulo}” (${livro.autor}).`,
    });
  }

  function reservar(livro, email) {
    emit("atividade", {
      tipo: "reserva",
      texto: `Reserva de “${livro.titulo}” para ${email}.`,
    });
  }

  const visiveis = livros.filter((livro) => {
    const doGenero = genero === "Todos" || livro.genero === genero;
    const texto = busca.trim().toLowerCase();
    const daBusca =
      texto === "" ||
      livro.titulo.toLowerCase().includes(texto) ||
      livro.autor.toLowerCase().includes(texto);
    return doGenero && daBusca;
  });

  return (
    <div className="bg-background text-foreground min-h-screen">
      <header className="border-b">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-4">
          <div className="flex flex-1 items-center gap-2">
            <Library className="size-7" />
            <div>
              <h1 className="text-xl leading-none font-bold">
                Biblioteca Digital
              </h1>
              <p className="text-muted-foreground text-sm">
                Catálogo da biblioteca — Trabalho 02 · PTAC 2
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="text-sm">
            <BookMarked className="size-4" />
            {totalEmprestimos}{" "}
            {totalEmprestimos === 1 ? "empréstimo ativo" : "empréstimos ativos"}
          </Badge>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTemaEscuro((v) => !v)}
            aria-label={temaEscuro ? "Mudar para tema claro" : "Mudar para tema escuro"}
          >
            {temaEscuro ? <Sun /> : <Moon />}
          </Button>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
        {/* Filtro por gênero (RF3) */}
        <section className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium">Gênero:</span>
          {["Todos", ...GENEROS].map((g) => (
            <Button
              key={g}
              size="sm"
              variant={genero === g ? "default" : "outline"}
              onClick={() => setGenero(g)}
            >
              {g}
            </Button>
          ))}
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por título ou autor..."
            className="border-input bg-transparent ml-auto h-9 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-64"
          />
        </section>

        <p className="text-muted-foreground text-sm">
          {visiveis.length}{" "}
          {visiveis.length === 1 ? "livro encontrado" : "livros encontrados"}{" "}
          · {livros.length} no acervo · {GENEROS.length} gêneros
        </p>

        {/* Catálogo (RF2) */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((livro) => (
            <LivroCard
              key={livro.id}
              livro={livro}
              emprestados={emprestados[livro.id] ?? 0}
              onEmprestar={emprestar}
              onDevolver={devolver}
              onReservar={reservar}
            />
          ))}
        </section>

        {visiveis.length === 0 && (
          <p className="text-muted-foreground py-8 text-center">
            Nenhum livro encontrado para esse filtro.
          </p>
        )}

        {/* Painel de Atividade (RF8) */}
        <PainelAtividade />
      </main>

      <footer className="border-t py-4 text-center text-sm text-muted-foreground">
        Biblioteca Digital · React + Vite + Tailwind CSS v4 + shadcn/ui
      </footer>
    </div>
  );
}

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

  // Filtro por seção da estante (RF3) e busca no fichário.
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
      {/* Placa da biblioteca: verde de sala de leitura com filete de latão. */}
      <header className="border-b-4 border-accent bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-5">
          <div className="flex flex-1 items-center gap-3">
            <Library className="size-9" />
            <div>
              <h1 className="font-display text-2xl leading-none font-bold tracking-wide">
                Biblioteca Digital
              </h1>
              <p className="mt-1 text-sm opacity-80">
                Sala de Leitura · Acervo Geral · Aberta de segunda a sexta,
                das 8h às 18h
              </p>
            </div>
          </div>
          <Badge
            variant="secondary"
            className="bg-primary-foreground/15 text-sm text-primary-foreground"
          >
            <BookMarked className="size-4" />
            {totalEmprestimos}{" "}
            {totalEmprestimos === 1 ? "livro emprestado" : "livros emprestados"}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setTemaEscuro((v) => !v)}
            aria-label={temaEscuro ? "Acender a luz da sala" : "Apagar a luz da sala"}
            className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            {temaEscuro ? <Sun /> : <Moon />}
            {temaEscuro ? "Acender a luz" : "Luz da sala"}
          </Button>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
        <p className="font-display text-center text-lg italic opacity-80">
          “Silêncio, por favor — e devolva o livro em até 14 dias.”
        </p>

        {/* Seções da estante (RF3) e fichário de busca. */}
        <section className="flex flex-wrap items-center gap-2">
          <span className="font-display text-sm font-bold tracking-wide uppercase">
            Seções da estante:
          </span>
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
            placeholder="Procurar no fichário por título ou autor..."
            className="border-input bg-card ml-auto h-9 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-64"
          />
        </section>

        <p className="text-muted-foreground text-sm">
          {visiveis.length}{" "}
          {visiveis.length === 1 ? "livro na estante" : "livros na estante"}{" "}
          · {livros.length} no acervo · {GENEROS.length} seções
        </p>

        {/* Estante (RF2): os livros ficam sobre a prateleira de madeira. */}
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
        <div className="shelf" aria-hidden="true" />

        {visiveis.length === 0 && (
          <p className="text-muted-foreground py-8 text-center">
            Nenhum livro encontrado nessa seção do fichário.
          </p>
        )}

        {/* Livro de Registro (RF8) */}
        <PainelAtividade />
      </main>

      <footer className="border-t py-4 text-center text-sm text-muted-foreground">
        Biblioteca Digital · Sala de Leitura · Trabalho 02 · PTAC 2
      </footer>
    </div>
  );
}

import { useState } from "react";
import { books } from "@/data/books";
import { emit } from "@/lib/eventBus";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function App() {
  // Estado elevado: compartilhado por vários componentes (lifting state up)
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]); // guarda só os ids
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [mostrarAtividade, setMostrarAtividade] = useState(true);

  // Derivado do estado (sem segundo estado contando itens)
  const livrosEmprestados = books.filter((book) => emprestimos.includes(book.id));

  function selecionarGenero(genero) {
    setGeneroAtivo(genero);
    emit("activity", `Filtro aplicado: ${genero}`);
  }

  function emprestar(book) {
    if (!book.available || emprestimos.includes(book.id)) return;
    setEmprestimos((anteriores) => [...anteriores, book.id]); // imutável
    emit("activity", `Livro emprestado: ${book.title}`);
  }

  function devolver(id) {
    setEmprestimos((anteriores) => anteriores.filter((item) => item !== id));
    const book = books.find((item) => item.id === id);
    emit("activity", `Livro devolvido: ${book.title}`);
  }

  return (
    // A classe "dark" fica no ancestral: as variantes dark: valem para os descendentes
    <div className={temaEscuro ? "dark" : ""}>
      <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
        <Header
          totalEmprestimos={emprestimos.length}
          temaEscuro={temaEscuro}
          onAlternarTema={() => setTemaEscuro((atual) => !atual)}
        />
        <main className="mx-auto max-w-5xl space-y-6 px-4 py-6">
          <section id="catalogo" className="space-y-4">
            <FilterBar generoAtivo={generoAtivo} onSelecionarGenero={selecionarGenero} />
            <BookGrid
              books={books}
              generoAtivo={generoAtivo}
              emprestimos={emprestimos}
              onEmprestar={emprestar}
            />
          </section>

          <section id="reservas" className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <LoanPanel livros={livrosEmprestados} onDevolver={devolver} />
            <ReservationForm />
            <div className="space-y-2">
              <Button variant="outline" onClick={() => setMostrarAtividade((v) => !v)}>
                {mostrarAtividade ? "Fechar atividade" : "Abrir atividade"}
              </Button>
              {mostrarAtividade && <ActivityPanel />}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}

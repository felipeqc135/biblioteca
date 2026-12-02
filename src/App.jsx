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
  // Estados compartilhados ficam aqui (lifting state up)
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]); // guarda só os ids
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [mostrarAtividade, setMostrarAtividade] = useState(true);

  // Calculado a partir de emprestimos (sem estado extra)
  const livrosEmprestados = books.filter((book) => emprestimos.includes(book.id));

  function selecionarGenero(genero) {
    setGeneroAtivo(genero);
    emit("activity", `Filtro aplicado: ${genero}`);
  }

  function emprestar(book) {
    if (!book.available || emprestimos.includes(book.id)) return;
    setEmprestimos((anteriores) => [...anteriores, book.id]); // array novo, sem push
    emit("activity", `Livro emprestado: ${book.title}`);
  }

  function devolver(id) {
    setEmprestimos((anteriores) => anteriores.filter((item) => item !== id));
    const book = books.find((item) => item.id === id);
    emit("activity", `Livro devolvido: ${book.title}`);
  }

  return (
    // A classe "dark" fica no elemento de fora; o dark: vale para quem está dentro
    <div className={temaEscuro ? "dark" : ""}>
      <div className="min-h-screen bg-white text-black dark:bg-stone-900 dark:text-white">
        <Header
          totalEmprestimos={emprestimos.length}
          temaEscuro={temaEscuro}
          onAlternarTema={() => setTemaEscuro((atual) => !atual)}
        />
        <main id="catalogo" className="mx-auto max-w-5xl space-y-4 p-4">
          <FilterBar generoAtivo={generoAtivo} onSelecionarGenero={selecionarGenero} />
          <BookGrid
            books={books}
            generoAtivo={generoAtivo}
            emprestimos={emprestimos}
            onEmprestar={emprestar}
          />
          <LoanPanel livros={livrosEmprestados} onDevolver={devolver} />
          <ReservationForm />
          <Button variant="outline" onClick={() => setMostrarAtividade((v) => !v)}>
            {mostrarAtividade ? "Fechar atividade" : "Abrir atividade"}
          </Button>
          {mostrarAtividade && <ActivityPanel />}
        </main>
        <Footer />
      </div>
    </div>
  );
}

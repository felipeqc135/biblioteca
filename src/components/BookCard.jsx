import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { checkAvailability } from "@/lib/availability";
import { emit } from "@/lib/eventBus";

// Uma cor por gênero (classes completas para o Tailwind enxergar)
const coresPorGenero = {
  Romance: "bg-rose-200 text-rose-900 dark:bg-rose-900 dark:text-rose-100",
  "Ficção Científica": "bg-sky-200 text-sky-900 dark:bg-sky-900 dark:text-sky-100",
  Fantasia: "bg-violet-200 text-violet-900 dark:bg-violet-900 dark:text-violet-100",
  História: "bg-amber-200 text-amber-900 dark:bg-amber-900 dark:text-amber-100",
  Tecnologia: "bg-emerald-200 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100",
};

export default function BookCard({ book, emprestado, onEmprestar }) {
  const { title, author, genre, pages, available } = book;
  // null = ainda não consultou | "loading" | "available" | "unavailable"
  const [consulta, setConsulta] = useState(null);

  async function consultar() {
    setConsulta("loading");
    const disponivel = await checkAvailability(book); // espera a Promise resolver
    setConsulta(disponivel ? "available" : "unavailable");
    emit("activity", `Consulta concluída: ${title}`);
  }

  const textoConsulta = {
    loading: "Consultando...",
    available: "Disponível para empréstimo",
    unavailable: "Indisponível no momento",
  }[consulta];

  return (
    <Card className="group gap-0 overflow-hidden py-0 transition-shadow hover:shadow-lg">
      {/* Capa placeholder: inicial do título, cresce no hover do card */}
      <div className={`flex h-32 items-center justify-center overflow-hidden ${coresPorGenero[genre]}`}>
        <span className="font-serif text-6xl font-bold transition-transform group-hover:scale-125">
          {title[0]}
        </span>
      </div>
      <CardContent className="space-y-1 p-4">
        <h2 className="font-serif text-lg font-bold leading-snug">{title}</h2>
        <p className="text-sm">{author}</p>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          {genre} · {pages} páginas
        </p>
        <p className="min-h-5 text-sm font-medium" aria-live="polite">
          {textoConsulta}
        </p>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 p-4 pt-0">
        <Button
          onClick={() => onEmprestar(book)}
          disabled={!available || emprestado}
          className="hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500"
        >
          {emprestado ? "Emprestado" : available ? "Emprestar" : "Indisponível"}
        </Button>
        <Button variant="outline" onClick={consultar} disabled={consulta === "loading"}>
          Consultar disponibilidade
        </Button>
      </CardFooter>
    </Card>
  );
}

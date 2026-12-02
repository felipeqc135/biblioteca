import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { checkAvailability } from "@/lib/availability";
import { emit } from "@/lib/eventBus";

export default function BookCard({ book, emprestado, onEmprestar }) {
  const { title, author, genre, pages, available } = book;
  const [consulta, setConsulta] = useState(""); // texto do resultado da consulta

  async function consultar() {
    setConsulta("Consultando...");
    const disponivel = await checkAvailability(book); // espera a Promise
    setConsulta(disponivel ? "Disponível para empréstimo" : "Indisponível no momento");
    emit("activity", `Consulta concluída: ${title}`);
  }

  return (
    <Card className="group gap-0 overflow-hidden py-0 hover:shadow-lg">
      {/* Capa: a inicial cresce quando o mouse passa no card */}
      <div className="flex h-28 items-center justify-center overflow-hidden bg-stone-200 dark:bg-stone-700">
        <span className="text-5xl font-bold group-hover:scale-125">{title[0]}</span>
      </div>
      <CardContent className="space-y-1 p-4">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="text-sm">{author}</p>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          {genre} - {pages} páginas
        </p>
        <p className="min-h-5 text-sm font-medium">{consulta}</p>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 p-4 pt-0">
        <Button
          onClick={() => onEmprestar(book)}
          disabled={!available || emprestado}
          className="hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500"
        >
          {emprestado ? "Emprestado" : available ? "Emprestar" : "Indisponível"}
        </Button>
        <Button variant="outline" onClick={consultar} disabled={consulta === "Consultando..."}>
          Consultar disponibilidade
        </Button>
      </CardFooter>
    </Card>
  );
}

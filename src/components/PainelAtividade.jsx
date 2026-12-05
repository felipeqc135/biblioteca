import { useEffect, useState } from "react";
import { Activity, BookOpen, RotateCcw, Mail } from "lucide-react";
import { subscribe } from "../lib/eventBus";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const ICONES = {
  emprestimo: <BookOpen className="size-4" />,
  devolucao: <RotateCcw className="size-4" />,
  reserva: <Mail className="size-4" />,
};

// Livro de Registro (RF8): não recebe os eventos por props. Ele assina o
// eventBus (padrão Observer) dentro de um useEffect, e o cleanup do useEffect
// cancela a inscrição quando o painel sai da tela — sem isso, cada remontagem
// acumularia um ouvinte e o mesmo evento apareceria várias vezes.
export default function PainelAtividade() {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    const cancelar = subscribe("atividade", (evento) => {
      setAtividades((anteriores) => [
        {
          id: Date.now() + Math.random(),
          hora: new Date().toLocaleTimeString("pt-BR"),
          ...evento,
        },
        ...anteriores,
      ].slice(0, 20));
    });
    return cancelar; // cleanup: cancela a inscrição no eventBus
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display flex items-center gap-2">
          <Activity className="size-5" />
          Livro de Registro
        </CardTitle>
      </CardHeader>
      <CardContent>
        {atividades.length === 0 ? (
          <p className="text-muted-foreground font-display text-sm italic">
            Nenhum registro ainda. Empreste, devolva ou reserve um livro e a
            bibliotecária anota tudo aqui.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {atividades.map((a) => (
              <li
                key={a.id}
                className="flex items-start gap-2 border-b border-dashed pb-2 text-sm last:border-0 last:pb-0"
              >                <Badge variant="secondary" className="mt-0.5 shrink-0">
                  {ICONES[a.tipo] ?? <Activity className="size-4" />}
                  {a.tipo}
                </Badge>
                <span className="flex-1">{a.texto}</span>
                <span className="text-muted-foreground shrink-0 text-xs">
                  {a.hora}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

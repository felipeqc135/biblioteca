import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { subscribe } from "@/lib/eventBus";

let proximoId = 0; // gera key única para cada atividade

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]); // começa vazio

  useEffect(() => {
    // Inscreve no event bus ao montar...
    const cancelar = subscribe("activity", (mensagem) => {
      setAtividades((anteriores) =>
        [{ id: proximoId++, mensagem }, ...anteriores].slice(0, 5) // só as 5 últimas
      );
    });
    // ...e cancela ao desmontar (cleanup): evita eventos duplicados
    return cancelar;
  }, []);

  return (
    <Card>
      <CardContent>
        <h2 className="mb-3 font-serif text-lg font-bold">Atividade recente</h2>
        {atividades.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-stone-400">Nada por aqui ainda.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {atividades.map(({ id, mensagem }) => (
              <li key={id}>{mensagem}</li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

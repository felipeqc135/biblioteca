import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { subscribe } from "@/lib/eventBus";

let proximoId = 0; // gera uma key única para cada atividade

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]); // começa vazio

  useEffect(() => {
    // Ao abrir o painel: passa a ouvir o event bus
    const cancelar = subscribe("activity", (mensagem) => {
      setAtividades((anteriores) =>
        [{ id: proximoId++, mensagem }, ...anteriores].slice(0, 5) // só as 5 últimas
      );
    });
    // Ao fechar o painel: para de ouvir (cleanup)
    return cancelar;
  }, []);

  return (
    <Card>
      <CardContent>
        <h2 className="mb-2 text-lg font-bold">Atividade recente</h2>
        {atividades.length === 0 && <p className="text-sm">Nada por aqui ainda.</p>}
        <ul className="space-y-1 text-sm">
          {atividades.map(({ id, mensagem }) => (
            <li key={id}>{mensagem}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

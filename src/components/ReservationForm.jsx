import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { emit } from "@/lib/eventBus";

/**
 * Confere se o e-mail tem "@" e um ponto depois dele.
 * @param {string} valor
 */
function emailValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

export default function ReservationForm() {
  const [email, setEmail] = useState(""); // input controlado
  const [erro, setErro] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // evita recarregar a página
    const limpo = email.trim();

    if (!emailValido(limpo)) {
      setErro("Digite seu e-mail para continuar.");
      setConfirmacao("");
      return;
    }

    setErro("");
    setConfirmacao(`Reserva registrada para ${limpo}.`);
    setEmail("");
    emit("activity", `Reserva enviada: ${limpo}`);
  }

  function handleChange(event) {
    setEmail(event.target.value);
    setErro(""); // o erro some quando o usuário digita
  }

  return (
    <Card>
      <CardContent>
        <h2 className="mb-2 text-lg font-bold">Reservar por e-mail</h2>
        <form onSubmit={handleSubmit} className="space-y-2" noValidate>
          <Input
            type="email"
            value={email}
            onChange={handleChange}
            placeholder="voce@exemplo.com"
            className="focus:ring-2 focus:ring-emerald-600"
          />
          {erro && <p className="text-sm text-red-600">{erro}</p>}
          {confirmacao && <p className="text-sm text-emerald-700">{confirmacao}</p>}
          <Button type="submit" className="hover:bg-emerald-700">
            Reservar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

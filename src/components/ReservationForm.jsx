import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { emit } from "@/lib/eventBus";

/**
 * Valida um e-mail simples: tem "@" e um ponto depois do "@".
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

    if (limpo === "" || !emailValido(limpo)) {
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
    if (erro) setErro(""); // o erro some quando o usuário corrige
  }

  return (
    <Card>
      <CardContent>
        <h2 className="mb-3 font-serif text-lg font-bold">Reservar por e-mail</h2>
        <form onSubmit={handleSubmit} className="space-y-2" noValidate>
          <label htmlFor="email-reserva" className="text-sm">
            Avisamos quando o livro estiver livre.
          </label>
          <Input
            id="email-reserva"
            type="email"
            value={email}
            onChange={handleChange}
            placeholder="voce@exemplo.com"
            className="focus:ring-2 focus:ring-emerald-600"
          />
          {erro && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {erro}
            </p>
          )}
          {confirmacao && (
            <p className="text-sm text-emerald-700 dark:text-emerald-400">{confirmacao}</p>
          )}
          <Button type="submit" className="hover:bg-emerald-700">
            Reservar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

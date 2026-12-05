import { useEffect, useRef, useState } from "react";
import { BookOpen, RotateCcw, Mail, Search, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

export default function LivroCard({
  livro,
  emprestados,
  onEmprestar,
  onDevolver,
  onReservar,
}) {
  const disponiveis = livro.exemplares - emprestados;
  const [email, setEmail] = useState("");
  const [erroEmail, setErroEmail] = useState("");
  const [reservaAberta, setReservaAberta] = useState(false);
  const [consultando, setConsultando] = useState(false);
  const [consulta, setConsulta] = useState(null);
  const temporizador = useRef(null);

  // Cleanup: se o cartão sair da tela no meio da consulta, o temporizador é
  // cancelado para não tentar atualizar um componente que não existe mais.
  useEffect(() => () => clearTimeout(temporizador.current), []);

  function consultarDisponibilidade() {
    setConsultando(true);
    setConsulta(null);
    // Simula a demora de uma consulta ao sistema da biblioteca (~1,5 s).
    temporizador.current = setTimeout(() => {
      setConsultando(false);
      setConsulta(
        disponiveis > 0
          ? `${disponiveis} ${disponiveis === 1 ? "exemplar disponível" : "exemplares disponíveis"} para empréstimo.`
          : "Sem exemplares disponíveis no momento. Faça uma reserva."
      );
    }, 1500);
  }

  function confirmarReserva() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErroEmail("Digite um e-mail válido, como nome@exemplo.com.");
      return;
    }
    onReservar(livro, email.trim());
    setEmail("");
    setErroEmail("");
    setReservaAberta(false);
  }

  return (
    <Card className="overflow-hidden pt-0">
      {/* Capa de tecido do livro: moldura dourada, lombada à esquerda e
          corte de páginas à direita, como um volume encadernado. */}
      <div
        className="flex h-40"
        style={{ backgroundColor: livro.cor }}
      >
        <div
          className="w-2 shrink-0 bg-black/25"
          aria-hidden="true"
        />
        <div className="m-3 flex flex-1 flex-col items-center justify-center gap-1 border border-white/50 px-3 py-2 text-center">
          <span className="font-display text-lg leading-tight font-bold text-white">
            {livro.titulo}
          </span>
          <span className="text-xs tracking-widest text-white/80 uppercase">
            {livro.autor}
          </span>
        </div>
        <div
          className="w-1.5 shrink-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, rgba(255,255,255,0.85) 0 2px, rgba(0,0,0,0.15) 2px 4px)",
          }}
          aria-hidden="true"
        />
      </div>
      <CardHeader>
        <CardTitle className="font-display text-base">{livro.titulo}</CardTitle>
        <CardDescription>
          {livro.autor} · {livro.ano} · {livro.paginas} páginas · Código{" "}
          {livro.codigo}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{livro.genero}</Badge>
          <Badge variant={disponiveis > 0 ? "default" : "destructive"}>
            {disponiveis > 0 ? `${disponiveis} disponíveis` : "Indisponível"}
          </Badge>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={consultarDisponibilidade}
          disabled={consultando}
        >
          {consultando ? (
            <>
              <Loader2 className="animate-spin" /> Consultando...
            </>
          ) : (
            <>
              <Search /> Consultar disponibilidade
            </>
          )}
        </Button>
        {consulta && (
          <p className="text-muted-foreground text-sm">{consulta}</p>
        )}
      </CardContent>
      <CardFooter className="gap-2">
        {disponiveis > 0 && (
          <Button size="sm" onClick={() => onEmprestar(livro)}>
            <BookOpen /> Emprestar
          </Button>
        )}
        {emprestados > 0 && (
          <Button size="sm" variant="secondary" onClick={() => onDevolver(livro)}>
            <RotateCcw /> Devolver
          </Button>
        )}
        <Dialog open={reservaAberta} onOpenChange={setReservaAberta}>
          <DialogTrigger asChild>
            <Button size="sm" variant="outline">
              <Mail /> Reservar
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">
                Reservar “{livro.titulo}”
              </DialogTitle>
              <DialogDescription>
                Informe seu e-mail para receber o aviso quando o livro estiver
                disponível para retirada no balcão.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2">
              <Input
                type="email"
                placeholder="nome@exemplo.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErroEmail("");
                }}
              />
              {erroEmail && (
                <p className="text-destructive text-sm">{erroEmail}</p>
              )}
            </div>
            <DialogFooter>
              <Button onClick={confirmarReserva}>Confirmar reserva</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}

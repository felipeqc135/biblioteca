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
      {/* Capa do livro: bloco de cor com as iniciais, sem imagem externa. */}
      <div
        className="flex h-36 items-center justify-center"
        style={{ backgroundColor: livro.cor }}
      >
        <span className="px-4 text-center text-lg font-bold text-white">
          {livro.titulo}
        </span>
      </div>
      <CardHeader>
        <CardTitle className="text-base">{livro.titulo}</CardTitle>
        <CardDescription>
          {livro.autor} · {livro.ano} · {livro.paginas} páginas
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
              <DialogTitle>Reservar “{livro.titulo}”</DialogTitle>
              <DialogDescription>
                Informe seu e-mail para receber o aviso quando o livro estiver
                disponível para retirada.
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

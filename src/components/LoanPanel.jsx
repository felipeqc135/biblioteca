import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function LoanPanel({ livros, onDevolver }) {
  return (
    <Card>
      <CardContent>
        <h2 className="mb-2 text-lg font-bold">Meus empréstimos</h2>
        {livros.length === 0 && <p className="text-sm">Nenhum livro emprestado.</p>}
        <ul className="space-y-2">
          {livros.map(({ id, title }) => (
            <li key={id} className="flex items-center justify-between text-sm">
              <span>{title}</span>
              <Button size="sm" variant="outline" onClick={() => onDevolver(id)}>
                Devolver
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

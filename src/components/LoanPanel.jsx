import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function LoanPanel({ livros, onDevolver }) {
  return (
    <Card>
      <CardContent>
        <h2 className="mb-3 font-serif text-lg font-bold">Meus empréstimos</h2>
        {livros.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-stone-400">Nenhum livro emprestado.</p>
        ) : (
          <ul className="space-y-2">
            {livros.map(({ id, title, author }) => (
              <li key={id} className="flex items-center justify-between gap-2 text-sm">
                <span>
                  <strong>{title}</strong>
                  <br />
                  <span className="text-stone-500 dark:text-stone-400">{author}</span>
                </span>
                <Button size="sm" variant="outline" onClick={() => onDevolver(id)}>
                  Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

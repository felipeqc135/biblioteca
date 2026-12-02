export default function Footer() {
  return (
    <footer className="border-t border-stone-300 bg-stone-100 dark:border-stone-700 dark:bg-stone-900">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:justify-between">
        <section>
          <h3 className="font-semibold">Horário de funcionamento</h3>
          <p>Seg a sex, 8h às 18h · Sáb, 8h às 12h</p>
        </section>
        <section>
          <h3 className="font-semibold">Links</h3>
          <ul className="flex gap-3">
            <li><a href="#catalogo" className="underline hover:text-emerald-700 focus:ring-2 focus:ring-emerald-600">Catálogo</a></li>
            <li><a href="#reservas" className="underline hover:text-emerald-700 focus:ring-2 focus:ring-emerald-600">Reservas</a></li>
          </ul>
        </section>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <footer className="bg-stone-100 dark:bg-stone-900">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:justify-between">
        <section>
          <h3 className="font-semibold">Horário de funcionamento</h3>
          <p>Seg a sex, 8h às 18h</p>
        </section>
        <section>
          <h3 className="font-semibold">Links</h3>
          <a href="#catalogo" className="underline hover:text-emerald-700">Catálogo</a>
        </section>
      </div>
    </footer>
  );
}

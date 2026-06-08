export function Section({ eyebrow, title, children, id }: { eyebrow: string; title: string; children: React.ReactNode; id: string }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">{eyebrow}</p>
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

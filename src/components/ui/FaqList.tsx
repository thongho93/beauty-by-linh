export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-14">
      <h2 className="heading mb-6">Vanlige spørsmål</h2>
      {items.map((faq) => (
        <details key={faq.q} className="border-t border-line">
          <summary className="flex min-h-14 items-center py-3 text-lg">{faq.q}</summary>
          <p className="pb-5 leading-relaxed text-mist">{faq.a}</p>
        </details>
      ))}
    </section>
  );
}

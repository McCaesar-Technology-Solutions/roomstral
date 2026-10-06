export function LegalDocument({
  kicker,
  title,
  intro,
  sections,
}: {
  kicker: string
  title: string
  intro: string
  sections: { heading: string; body: string[] }[]
}) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{kicker}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">{title}</h1>
      <p className="mt-5 text-base leading-relaxed text-ink-soft">{intro}</p>
      <div className="mt-12 space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold tracking-tight text-ink">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-soft">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  )
}

/**
 * Shared section header.
 * The eyebrow is styled as an API route ("GET /skills") — a nod to the
 * REST/microservices work that runs through the whole resume.
 */
export default function SectionHeading({ route, title, lede }) {
  return (
    <header className="sec-head" data-reveal>
      <p className="sec-head__route">
        <span className="sec-head__method">GET</span>/{route}
      </p>
      <h2 className="sec-head__title">{title}</h2>
      {lede && <p className="sec-head__lede">{lede}</p>}
    </header>
  )
}

export default function Section({ title, children, animationClass = 'animate-fade-in-up' }) {
  return (
    <section className={`section ${animationClass}`}>
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  )
}

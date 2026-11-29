export function Soon({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="screen">
      <header className="topbar">
        <div className="h1">{title}</div>
      </header>
      <section className="card soon">
        <div className="kicker accent">Скоро</div>
        <ul>
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

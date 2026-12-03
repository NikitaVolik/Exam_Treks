const routes = [
  ["Горный поход", "hiking.webp"],
  ["Сплав на байдарках", "kayak.webp"],
  ["Лесной кемпинг", "camping.webp"],
  ["Поход по долине", "valley.webp"]
]

export default function HomePage({ user }) {
  return (
    <>
      <section className="grid cols-2 home-hero">
        <img className="hero-image" src="/images/home-hero.webp" alt="" />
        <div className="hero-content stack">
          <h1>Тропа</h1>
          <p>Путешествия с заявкой и понятным статусом подготовки.</p>
          <a className="btn" href={user ? "/new" : "/login?next=/new"}>
            Оформить заявку
          </a>
        </div>
      </section>
      <section className="stack">
        <h2>Маршруты</h2>
        <div className="grid cols-2">
          {routes.map(([name, image]) => (
            <article className="card stack" key={name}>
              <img className="card-image" src={"/images/" + image} alt="" />
              <h3>{name}</h3>
              <a href={user ? "/new" : "/login?next=/new"}>Записаться</a>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
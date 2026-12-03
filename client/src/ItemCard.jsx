const imageNames = new Map([
  ["Горный поход", "hiking.webp"],
  ["Сплав на байдарках", "kayak.webp"],
  ["Лесной кемпинг", "camping.webp"],
  ["Поход по долине", "valley.webp"]
])

export default function ItemCard({ item, children }) {
  const image = imageNames.get(item.title)

  return (
    <>
      <article className="card item-card">
        {image && <img className="card-cover" src={"/images/" + image} alt="" loading="lazy" />}
        <div className="card-body">
          {children}
        </div>
      </article>
    </>
  )
}
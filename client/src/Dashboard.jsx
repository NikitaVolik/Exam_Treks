import { useEffect, useState } from "react";
import { api } from "./api.js";
import { statusLabel } from "./statuses.js";
import Slider from "./Slider.jsx";
import ItemCard from "./ItemCard.jsx";

const slides = [
  { src: '/images/slide-camp.webp', alt: 'Изображение 1' },
  { src: '/images/slide-night.webp', alt: 'Изображение 2' },
  { src: '/images/slide-ridge.webp', alt: 'Изображение 3' }
]

export default function Dashboard({ user }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    api('/items').then(data => { if (active) setItems(data) })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <div className="row">
        <h1>Личный кабинет</h1>
        <p>Пользователь: {user.login}</p>
      </div>
      <Slider slides={slides}/>
      <div className="row">
        <h2>Мои заявки</h2>
        <a href="/account">Обновить список</a>
      </div>

      {loading && <p>Загрузка...</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      {!loading && !error && items.length === 0 && (
        <p>Заявок пока нет. <a href="/new">Добавить заявку</a></p>
      )}
      <div className="grid cols-2">
        {items.map(item => (
          <ItemCard key={item.id} item={item}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p>Количество участников: {item.quantity}</p>
            <p>Дата путешествия: {item.visit_date}</p>
            <p>Статус: <span className="status-badge">{statusLabel(item.status)}</span></p>
          </ItemCard>
        ))}
      </div>
    </>
  )
}
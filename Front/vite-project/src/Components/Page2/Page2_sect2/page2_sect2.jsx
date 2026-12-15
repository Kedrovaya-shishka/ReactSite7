import { useEffect, useState } from 'react'
import api, { API_URL } from '../../../api/axios.js'
import styles from './page2_sect2.module.scss'

export default function Page2_sect2() {
  const [dishes, setDishes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    api
      .get('/api/promo-dishes')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setDishes(res.data)
        } else {
          setError('Неверный формат данных')
        }
      })
      .catch(() => {
        setError('Не удалось загрузить акции из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  return (
    <section className={styles.sect2}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <p>Hot Promo</p>
          <h2>Special Offer on Sunday</h2>
        </div>
        {loading && <p className={styles.status}>Загрузка...</p>}
        {error && <p className={styles.error}>{error}</p>}
        {!loading && !error && (
          <div className={styles.cards}>
            {dishes.map((item) => (
              <article key={item.id} className={styles.card}>
                <div className={styles.img_wrap}>
                  <img
                    src={`${API_URL}${item.image_url}`}
                    alt={item.title}
                  />
                  {item.discount && (
                    <span className={styles.badge}>{item.discount}</span>
                  )}
                </div>
                <h3>{item.title}</h3>
                <span className={styles.price}>{item.price}</span>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

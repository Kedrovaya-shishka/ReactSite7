import { useEffect, useState } from 'react'
import api from '../../../api/axios.js'
import { Hero } from '../../../Photo.js'
import styles from './page2_sect6.module.scss'

export default function Page2_sect6() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    api
      .get('/api/desserts')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setItems(res.data)
        } else {
          setError('Неверный формат данных')
        }
      })
      .catch(() => {
        setError('Не удалось загрузить десерты из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  return (
    <section className={styles.sect6}>
      <div className={styles.container}>
        <div className={styles.photos}>
          <div className={styles.top_photos}>
            <img className={styles.bat_img} src={Hero.Bat} alt="Ravva Kesari" />
            <img className={styles.cake_img} src={Hero.Cake} alt="Falooda" />
          </div>
          <img className={styles.egg_img} src={Hero.Egg} alt="Gulab Jamun" />
        </div>
        <div className={styles.menu_card}>
          <h2>Deserts</h2>
          {loading && <p className={styles.status}>Загрузка...</p>}
          {error && <p className={styles.error}>{error}</p>}
          {!loading && !error && (
            <div className={styles.list}>
              {items.map((item) => (
                <div key={item.id} className={styles.item}>
                  <div className={styles.item_top}>
                    <span>{item.title}</span>
                    <div className={styles.dots}></div>
                    <h3>{item.price}</h3>
                  </div>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

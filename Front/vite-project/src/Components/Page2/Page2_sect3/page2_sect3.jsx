import { useEffect, useState } from 'react'
import api from '../../../api/axios.js'
import { Hero } from '../../../Photo.js'
import styles from './page2_sect3.module.scss'

export default function Page2_sect3() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    api
      .get('/api/menu')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setItems(res.data)
        } else {
          setError('Неверный формат данных')
        }
      })
      .catch(() => {
        setError('Не удалось загрузить меню из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  return (
    <section className={styles.sect3}>
      <div className={styles.container}>
        <div className={styles.menu_card}>
          <h2>Appertizer</h2>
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
        <div className={styles.photos}>
          <div className={styles.mid_col}>
            <img className={styles.ed} src={Hero.Ed} alt="Chilli Paneer" />
            <img className={styles.de} src={Hero.De} alt="Chicken Lollipop" />
          </div>
          <div className={styles.right_col}>
            <img
              className={styles.blin}
              src={Hero.Blin}
              alt="Veg Spring Rolls"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

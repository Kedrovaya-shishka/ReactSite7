import { useEffect, useState } from 'react'
import api, { API_URL } from '../../../api/axios.js'
import styles from './page1_sect6.module.scss'

export default function Page1_sect6() {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeIndex, setActiveIndex] = useState(1)
  useEffect(() => {
    api
      .get('/api/packages')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setPackages(res.data)
        } else {
          setError('Неверный формат данных')
        }
      })
      .catch(() => {
        setError('Не удалось загрузить предложения из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  return (
    <section className={styles.sect6}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <p>Combo Offers</p>
          <h2>Best Recommendation Menu</h2>
        </div>
        {loading && <p className={styles.status}>Загрузка...</p>}
        {error && <p className={styles.error}>{error}</p>}
        {!loading && !error && (
          <div className={styles.cards}>
            {packages.map((item, index) => {
              const isActive = activeIndex === index
              return (
                <div
                  key={item.id}
                  className={`${styles.card} ${isActive ? styles.active : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <img
                    className={styles.photo}
                    src={`${API_URL}${item.image_url}`}
                    alt={item.title}
                  />
                  <div className={styles.info_box}>
                    <div className={styles.title_row}>
                      <span className={styles.line}></span>
                      <h3>{item.title}</h3>
                    </div>
                    {isActive && (
                      <div className={styles.details}>
                        <p className={styles.items}>{item.items}</p>
                        <div className={styles.price_row}>
                          <span className={styles.price}>{item.price}</span>
                          <span className={styles.unit}>{item.price_unit}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

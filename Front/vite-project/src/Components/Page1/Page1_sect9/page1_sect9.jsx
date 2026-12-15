import { useEffect, useState } from 'react'
import api, { API_URL } from '../../../api/axios.js'
import styles from './page1_sect9.module.scss'

export default function Page1_sect9() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    api
      .get('/api/recipes')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setRecipes(res.data)
        } else {
          setError('Неверный формат данных')
        }
      })
      .catch(() => {
        setError('Не удалось загрузить рецепты из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  return (
    <section className={styles.sect9}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <p>Recipes</p>
          <h2>Tips & Tricks</h2>
        </div>
        {loading && <p className={styles.status}>Загрузка...</p>}
        {error && <p className={styles.error}>{error}</p>}
        {!loading && !error && (
          <div className={styles.cards}>
            {recipes.map((item) => (
              <article key={item.id} className={styles.card}>
                <div className={styles.img_wrap}>
                  <img
                    src={`${API_URL}${item.image_url}`}
                    alt={item.title}
                  />
                </div>
                <div className={styles.body}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className={styles.author}>
                    <span className={styles.avatar}></span>
                    <span>{item.author}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import api from '../../../api/axios.js'
import styles from './page1_sect8.module.scss'

export default function Page1_sect8() {
  const [reviews, setReviews] = useState([])
  const [current, setCurrent] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    api
      .get('/api/testimonials')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setReviews(res.data)
        } else {
          setError('Неверный формат данных')
        }
      })
      .catch(() => {
        setError('Не удалось загрузить отзывы из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  const handlePrev = () => {
    if (reviews.length === 0) return
    setCurrent((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))
  }
  const handleNext = () => {
    if (reviews.length === 0) return
    setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1))
  }
  const activeReview = reviews[current]
  return (
    <section className={styles.sect8}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <h3>Testimonials</h3>
          <h2>Customer Reviews</h2>
        </div>
        {loading && <p className={styles.status}>Загрузка...</p>}
        {error && <p className={styles.error}>{error}</p>}
        {!loading && !error && activeReview && (
          <div className={styles.slider}>
            <button
              type="button"
              className={styles.arrow}
              onClick={handlePrev}
              aria-label="Previous review"
            >
              &#8249;
            </button>
            <div className={styles.review_box}>
              <p className={styles.text}>{activeReview.review_text}</p>
              <span className={styles.quote}>&rdquo;</span>
              <h4 className={styles.author}>{activeReview.author_name}</h4>
            </div>
            <button
              type="button"
              className={styles.arrow}
              onClick={handleNext}
              aria-label="Next review"
            >
              &#8250;
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

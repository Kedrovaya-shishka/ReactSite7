import styles from './page1_sect3.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page1_sect3() {
  return (
    <section className={styles.sect3}>
      <div className={styles.container}>
        <div className={styles.photos}>
          <img
            className={styles.photo_one}
            src={Hero.Potoone}
            alt="Restaurant interior"
          />
          <img
            className={styles.photo_two}
            src={Hero.Pototwo}
            alt="Restaurant hall"
          />
        </div>
        <div className={styles.card_wrap}>
          <div className={styles.card}>
            <span>About Us</span>
            <h2>Our Story Make History</h2>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto
            </p>
            <a href="#about">Read More →</a>
          </div>
        </div>
      </div>
    </section>
  )
}

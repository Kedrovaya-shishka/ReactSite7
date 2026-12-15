import styles from './page1_sect2.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page1_sect2() {
  return (
    <section className={styles.sect2}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <img src={Hero.Discover} alt="Discover" />
          <h2>Our Specialist Cuisine</h2>
        </div>
        <div className={styles.cards}>
          <div className={styles.row}>
            <div className={styles.card}>
              <div className={styles.card_top}>
                <img src={Hero.middleEastIcon} alt="Middle - East Food" />
                <h3>Middle - East Food</h3>
              </div>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit
                <br />
                voluptatem accusantium doloremque laudantium,
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.card_top}>
                <img src={Hero.koreanIcon} alt="Korean Food" />
                <h3>Korean Food</h3>
              </div>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit
                <br />
                voluptatem accusantium doloremque laudantium,
              </p>
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.card}>
              <div className={styles.card_top}>
                <img src={Hero.westernIcon} alt="Western Food" />
                <h3>Western Food</h3>
              </div>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit
                <br />
                voluptatem accusantium doloremque laudantium,
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.card_top}>
                <img src={Hero.chineseIcon} alt="Chinese Food" />
                <h3>Chinese Food</h3>
              </div>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit
                <br />
                voluptatem accusantium doloremque laudantium,
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

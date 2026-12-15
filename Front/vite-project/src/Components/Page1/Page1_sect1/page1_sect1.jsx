import styles from './page1_sect1.module.scss'
import Header from '../../../Header/header'
import { Hero } from "../../../Photo.js"

export default function Page1_sect1() {
  return (
    <section
      className={styles.sect1}
      style={{ backgroundImage: `url(${Hero.HRO})` }}
  >

      <Header />

      <div className={styles.big_container}>
        <div className={styles.left}>
          <img src={Hero.Welcome} alt="Welcome" />

          <h1>
            The Authentic
            <br />
            South Indian Food
          </h1>

          <p>
            Sed ut perspiciatis unde omnis iste natus error sit
            <br className={styles.desktop_break} />
            voluptatem accusantium doloremque laudantium
          </p>

          <button className={styles.button} type="button">
            KNOW MORE
          </button>
        </div>

        <div className={styles.right}>
          <img src={Hero.biryani} alt="Biryani" />
        </div>
      </div>
    </section>
  )
}

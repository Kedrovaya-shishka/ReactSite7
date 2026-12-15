import styles from './page1_sect4.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page1_sect4() {
  return (
    <section
      className={styles.sect4}
      style={{ backgroundImage: `url(${Hero.Fon222})` }}
    >
      <div className={styles.video_wrap}>
        <button className={styles.play_btn} type="button" aria-label="Play video">
          <img src={Hero.Vide} alt="Play" />
        </button>
      </div>
    </section>
  )
}

import styles from './page2_sect7.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page2_sect7() {
  return (
    <section className={styles.sect7}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <p>Discover</p>
          <h2>The Best Ingredients</h2>
        </div>
        <div className={styles.video_box}>
          <button type="button" className={styles.play_btn} aria-label="Play video">
            <img src={Hero.Vide} alt="Play" />
          </button>
        </div>
      </div>
    </section>
  )
}

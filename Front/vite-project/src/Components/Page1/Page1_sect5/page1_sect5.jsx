import styles from './page1_sect5.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page1_sect5() {
  return (
    <section className={styles.sect5} id="menu">
      <div className={styles.container}>
        <div className={styles.menu_card}>
          <div className={styles.item}>
            <div className={styles.item_top}>
              <span>Chicken Biryani</span>
              <div className={styles.dots}></div>
              <h3>$8.9</h3>
            </div>
            <p>Sed ut perspiciatis unde omnis iste natus ero</p>
          </div>
          <div className={styles.item}>
            <div className={styles.item_top}>
              <span>Chicken Tikka Masala</span>
              <div className={styles.dots}></div>
              <h3>$6.8</h3>
            </div>
            <p>Sed ut perspiciatis unde omnis iste natus ero</p>
          </div>
          <div className={styles.item}>
            <div className={styles.item_top}>
              <span>Chicken 65 Biryani</span>
              <div className={styles.dots}></div>
              <h3>$9.9</h3>
            </div>
            <p>Sed ut perspiciatis unde omnis iste natus ero</p>
          </div>
          <div className={styles.item}>
            <div className={styles.item_top}>
              <span>Chicken Curry Special</span>
              <div className={styles.dots}></div>
              <h3>$11.2</h3>
            </div>
            <p>Sed ut perspiciatis unde omnis iste natus ero</p>
          </div>
          <div className={styles.item}>
            <div className={styles.item_top}>
              <span>Methi Chaman</span>
              <div className={styles.dots}></div>
              <h3>$10.5</h3>
            </div>
            <p>Sed ut perspiciatis unde omnis iste natus ero</p>
          </div>
        </div>
        <div className={styles.photo_wrap}>
          <img src={Hero.Fuaa} alt="Indian dishes" />
        </div>
      </div>
    </section>
  )
}

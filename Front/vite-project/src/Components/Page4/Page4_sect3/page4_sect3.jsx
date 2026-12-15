import styles from './page4_sect3.module.scss'

export default function Page4_sect3() {
  return (
    <section className={styles.sect3}>
      <div className={styles.container}>
        <div className={styles.hours_card}>
          <h2>Opening Hours</h2>
          <ul>
            <li>
              <span className={styles.day}>Monday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Tuesday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Wednesday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Thursday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Friday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Saturday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Sunday</span>
              <span className={styles.closed}>Closed</span>
            </li>
          </ul>
        </div>
        <div className={styles.boxes}>
          <div className={styles.mid_col}>
            <div className={styles.box_top}></div>
            <div className={styles.box_bottom}></div>
          </div>
          <div className={styles.right_col}>
            <div className={styles.box_tall}></div>
          </div>
        </div>
      </div>
    </section>
  )
}

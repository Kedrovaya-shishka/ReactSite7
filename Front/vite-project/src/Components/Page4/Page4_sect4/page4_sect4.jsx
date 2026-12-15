import styles from './page4_sect4.module.scss'

export default function Page4_sect4() {
  return (
    <section className={styles.sect4}>
      <div className={styles.container}>
        <div className={styles.left}>
          <p className={styles.sub}>Discover</p>
          <h2>
            Our Chef will Make
            <br />
            You Satisfying
          </h2>
          <p className={styles.desc}>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo
          </p>
          <button type="button" className={styles.order_btn}>
            ORDER NOW
          </button>
        </div>
        <div className={styles.box_wrap}>
          <div className={styles.media_box}></div>
        </div>
      </div>
    </section>
  )
}

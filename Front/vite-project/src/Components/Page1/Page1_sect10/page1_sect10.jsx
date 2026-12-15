import styles from './page1_sect10.module.scss'

export default function Page1_sect10() {
  return (
    <section className={styles.sect10}>
      <div className={styles.container}>
        <div className={styles.text}>
          <p>Newsletter</p>
          <h2>Subscribe Now !</h2>
        </div>
        <div className={styles.form}>
          <input type="email" placeholder="Your Email" />
          <button type="button">SUBSCRIBE</button>
        </div>
      </div>
    </section>
  )
}

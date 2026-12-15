import { useState } from 'react'
import api from '../../../api/axios.js'
import styles from './page1_sect7.module.scss'

export default function Page1_sect7() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [guests, setGuests] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setIsError(false)
    setLoading(true)
    try {
      const res = await api.post('/api/bookings', {
        name,
        phone,
        guests,
        date,
        time,
      })
      setMessage(res.data.message || 'Столик успешно забронирован!')
      setName('')
      setPhone('')
      setGuests('')
      setDate('')
      setTime('')
    } catch (error) {
      setMessage(error.response?.data?.error || 'Ошибка отправки бронирования')
      setIsError(true)
    } finally {
      setLoading(false)
    }
  }
  return (
    <section className={styles.sect7}>
      <div className={styles.container}>
        <div className={styles.left}>
          <h3>Reservation</h3>
          <h2>
            Fell Happiness by Making
            <br />a Reservation
          </h2>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architectoerror sit
            voluptatem accusantium doloremque laudantium ab illo inventore
            veritatis et quasi
          </p>
        </div>
        <form className={styles.form_box} onSubmit={handleSubmit}>
          <h2>Book Table</h2>
          <div className={styles.fields}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className={styles.row}>
              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <input
                type="text"
                placeholder="2 Person"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              />
            </div>
            <div className={styles.row}>
              <input
                type="text"
                placeholder="21/07/2024"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <input
                type="text"
                placeholder="19.00 PM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" className={styles.book_btn} disabled={loading}>
            {loading ? 'SENDING...' : 'BOOK NOW'}
          </button>
          {message && (
            <p className={isError ? styles.error_msg : styles.success_msg}>
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

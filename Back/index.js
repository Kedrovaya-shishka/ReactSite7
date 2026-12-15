require('dotenv').config()
const express = require("express")
const cors = require("cors")
const{Pool} = require("pg")
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')


const app = express()
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

const PORT = 3000
const pool = new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    database:process.env.DB_NAME,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
    connectionTimeoutMillis: 3000,
})

app.get('/api/main', async (req, res)=>{
    try{
        const result = await pool.query('SELECT * FROM photos')
        res.json(result.rows)
    }catch(error){
        res.status(500).json({error:`Server error ${error.message}`})
    }
})

app.get('/api/menu', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, price, description FROM menu_items ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error ${error.message}` })
  }
})

app.get('/api/packages', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, items, price FROM packages ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error ${error.message}` })
  }
})


app.post('/api/bookings', async (req, res) => {
  const { name, phone, guests, date, time } = req.body

  if (!name || !phone || !guests || !date || !time) {
    return res.status(400).json({ error: 'Заполните все поля' })
  }

  try {
    let result = await pool.query(
      'SELECT * FROM bookings WHERE customer_name = $1 AND phone = $2 LIMIT 1',
      [name, phone]
    )

    if (result.rows.length > 0) {
      return res.json({
        message: `С возвращением, ${result.rows[0].customer_name}!`,
        booking: result.rows[0],
      })
    }

    const [day, month, year] = date.split('/')
    const formattedDate = `${year}-${month}-${day}`
    const formattedTime = time.replace('.', ':').slice(0, 5)

    result = await pool.query(
      'INSERT INTO bookings (customer_name, phone, guests_count, booking_date, booking_time) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, phone, parseInt(guests) || 1, formattedDate, formattedTime]
    )

    res.status(201).json({
      message: 'Столик успешно забронирован!',
      booking: result.rows[0],
    })
  } catch (error) {
    res.status(500).json({ error: `Ошибка БД: ${error.message}` })
  }
})

app.get('/api/recipes', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, description, author, image_url FROM recipes ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})

app.get('/api/promo-dishes', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, price, discount, image_url FROM promo_dishes ORDER BY id ASC'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})


app.post('/api/contacts', async (req, res) => {
  const { name, email, phone, subject, message } = req.body

  if (!name || !email || !phone || !subject || !message) {
    return res.status(400).json({ error: 'Заполните все поля формы' })
  }

  try {
    const result = await pool.query(
      `INSERT INTO contacts (name, email, phone, subject, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, email, created_at`,
      [name.trim(), email.trim(), phone.trim(), subject.trim(), message.trim()]
    )

    res.status(201).json({
      message: 'Сообщение успешно отправлено!',
      contact: result.rows[0],
    })
  } catch (error) {
    res.status(500).json({ error: `Ошибка БД: ${error.message}` })
  }
})

app.listen(PORT, () =>{
   console.log(`Server running on port ${PORT}`)

})
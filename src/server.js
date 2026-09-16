import express from 'express'
import routes from './routes/routes.js'

const app = express()

app.use(routes)

const PORT = 5001

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

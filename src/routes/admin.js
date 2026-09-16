import express from 'express'

const router = express.Router()

router.get('/admin', (req, res) => {
    res.json({ message: 'Admin page' })
})

export default router

import express from 'express'
import type { Request, Response } from 'express'

const router = express.Router()

router.get('/admin', (req: Request, res: Response) => {
    res.json({ message: 'Admin page' })
})

export default router

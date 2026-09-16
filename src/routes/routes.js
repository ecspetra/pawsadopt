import express from 'express'
import adminRouter from './admin.js'
import loginRouter from './login.js'
import signupRouter from './signup.js'

const router = express.Router()

router.use(adminRouter)
router.use(loginRouter)
router.use(signupRouter)

export default router

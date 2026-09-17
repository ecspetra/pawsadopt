import bcrypt from 'bcryptjs'
import { prisma } from '../config/db.js'

const signup = async (req, res) => {
    const body = req.body

    const { name, email, password } = body

    const isExistingUser = await prisma.user.findUnique({
        where: {
            email: email
        }
    })

    if (isExistingUser) {
        return res.status(400).json({ error: 'User already exists' })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const user = await prisma.user.create({
        data: {
            name: name,
            email: email,
            password: hashedPassword
        }
    })

    res.status(200).json({
        status: 'success',
        data: {
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        }
    })
}

export { signup }

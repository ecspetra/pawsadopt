import { prisma } from '../config/db.js'
import bcrypt from "bcryptjs";

const login = async (req, res) => {
    const body = req.body

    const { email, password } = body

    const user = await prisma.user.findUnique({
        where: {
            email: email
        }
    })

    if (!user) {
        return res.status(401).json({ error: 'Invalid Credentials' })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(401).json({error: 'Invalid Password'})
    }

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

export { login }

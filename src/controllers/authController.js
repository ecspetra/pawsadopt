import bcrypt from 'bcryptjs'
import { prisma } from '../config/db.js'
import { generateToken } from '../utils/generateToken.js'

const signup = async (req, res) => {
    const body = req.body

    const { name, email, password } = body

    const isExistingUser = await prisma.user.findUnique({
        where: {
            email: email,
        },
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
            password: hashedPassword,
        },
    })

    const token = generateToken(user.id, res)

    res.status(200).json({
        status: 'success',
        data: {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
            token,
        },
    })
}

const login = async (req, res) => {
    const body = req.body

    const { email, password } = body

    const user = await prisma.user.findUnique({
        where: {
            email: email,
        },
    })

    if (!user) {
        return res.status(401).json({ error: 'Invalid Credentials' })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid Password' })
    }

    const token = generateToken(user.id, res)

    res.status(200).json({
        status: 'success',
        data: {
            user: {
                id: user.id,
                email: user.email,
            },
            token,
        },
    })
}

const logout = async (req, res) => {
    res.cookie('token', '', { httpOnly: true, expires: new Date(0) })

    res.status(200).json({
        status: 'success',
        message: 'Logged out',
    })
}

export { signup, login, logout }

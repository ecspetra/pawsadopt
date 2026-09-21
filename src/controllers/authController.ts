import bcrypt from 'bcryptjs'
import { prisma } from '../config/db.ts'
import { generateToken } from '../utils/generateToken.ts'
import type { Request, Response } from 'express'

const signup = async (req: Request, res: Response) => {
    const body = req.body

    const { firstName, lastName, email, password } = body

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
            firstName: firstName,
            lastName: lastName,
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
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                isAdmin: user.isAdmin,
            },
            token,
        },
    })
}

const login = async (req: Request, res: Response) => {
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
                isAdmin: user.isAdmin,
            },
            token,
        },
    })
}

const logout = async (req: Request, res: Response) => {
    res.cookie('token', '', { httpOnly: true, expires: new Date(0) })

    res.status(200).json({
        status: 'success',
        message: 'Logged out',
    })
}

const me = async (req: Request, res: Response) => {
    const user = await prisma.user.findUnique({
        where: { id: req.user!.id },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            isAdmin: true,
        },
    })

    if (!user) {
        return res.status(401).json({ error: 'Not authenticated' })
    }

    res.status(200).json({
        status: 'success',
        data: { user },
    })
}

export { signup, login, logout, me }

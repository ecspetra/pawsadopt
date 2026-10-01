import jwt from 'jsonwebtoken'
import type { NextFunction, Request, Response } from 'express'
import { prisma } from '../config/db.ts'

export const requireAuth = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    let token

    if (
        req.headers.authorization &&
        req.headers.authorization.split(' ')[0] === 'Bearer'
    ) {
        token = req.headers.authorization.split(' ')[1]
    } else if (req.cookies?.token) {
        token = req.cookies.token
    }

    if (!token) {
        return res.status(401).json({ error: 'Not authenticated' })
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET as string) as {
            id: string
            iat: number
        }

        const user = await prisma.user.findUnique({
            where: { id: payload.id },
        })

        if (!user) {
            return res.status(401).json({ error: 'Not authenticated' })
        }

        if (
            user.passwordChangedAt &&
            payload.iat < Math.floor(user.passwordChangedAt.getTime() / 1000)
        ) {
            return res
                .status(401)
                .json({ error: 'Session expired, please log in again' })
        }

        req.user = user
        next()
    } catch {
        return res.status(401).json({ error: 'Invalid or expired token' })
    }
}

export const requireAdmin = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const user = await prisma.user.findUnique({
        where: { id: req.user!.id },
        select: { isAdmin: true },
    })

    if (!user?.isAdmin) {
        return res.status(403).json({ error: 'Admin access required' })
    }

    next()
}

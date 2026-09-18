import jwt from 'jsonwebtoken'
import type { NextFunction, Request, Response } from 'express'
import { prisma } from '../config/db.ts'

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies?.token

    if (!token) {
        return res.status(401).json({ error: 'Not authenticated' })
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string }
        req.user = { id: payload.id }
        next()
    } catch {
        return res.status(401).json({ error: 'Invalid or expired token' })
    }
}

export const requireAdmin = async (req: Request, res: Response, next: NextFunction) => {
    const user = await prisma.user.findUnique({
        where: { id: req.user!.id },
        select: { isAdmin: true },
    })

    if (!user?.isAdmin) {
        return res.status(403).json({ error: 'Admin access required' })
    }

    next()
}

import 'express'

declare global {
    namespace Express {
        interface Request {
            /** Set by the `requireAuth` middleware. Read it with `getAuthUser(req)`. */
            user?: { id: string; isAdmin: boolean }
        }
    }
}

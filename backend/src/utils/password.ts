import { randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import { validationError } from './httpError.ts'

const SALT_ROUNDS = 10

const DUMMY_PASSWORD_HASH = bcrypt.hashSync(
    randomBytes(32).toString('hex'),
    SALT_ROUNDS,
)

export const hashPassword = (password: string): Promise<string> =>
    bcrypt.hash(password, SALT_ROUNDS)

export const verifyPassword = async (
    password: string,
    hash: string | null | undefined,
): Promise<boolean> => {
    const matches = await bcrypt.compare(password, hash ?? DUMMY_PASSWORD_HASH)
    return Boolean(hash) && matches
}

export const assertCurrentPassword = async (
    storedHash: string | null,
    currentPassword: string | undefined,
): Promise<void> => {
    if (!storedHash) return

    if (!currentPassword) {
        throw validationError([
            { path: 'currentPassword', message: 'Required' },
        ])
    }

    if (!(await verifyPassword(currentPassword, storedHash))) {
        throw validationError([
            {
                path: 'currentPassword',
                message: 'Current password is incorrect',
            },
        ])
    }
}

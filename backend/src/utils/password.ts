import { randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import { validationError } from './httpError.ts'

const SALT_ROUNDS = 10

/** Hash of an unknowable random value, compared against when there is no stored hash. */
const DUMMY_PASSWORD_HASH = bcrypt.hashSync(
    randomBytes(32).toString('hex'),
    SALT_ROUNDS,
)

export const hashPassword = (password: string): Promise<string> =>
    bcrypt.hash(password, SALT_ROUNDS)

/**
 * Checks a password against a stored hash. Accounts without a password
 * (unknown user, Google-only sign-in) never match, but still pay the bcrypt
 * cost so response times don't reveal whether the account exists.
 */
export const verifyPassword = async (
    password: string,
    hash: string | null | undefined,
): Promise<boolean> => {
    const matches = await bcrypt.compare(password, hash ?? DUMMY_PASSWORD_HASH)
    return Boolean(hash) && matches
}

/**
 * Re-authentication for sensitive account changes. Accounts created with
 * Google have no password, so there is nothing to confirm.
 */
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

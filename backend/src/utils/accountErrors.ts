import { validationError } from './httpError.ts'

export const emailTakenError = () =>
    validationError([
        { path: 'email', message: 'This email is already registered' },
    ])

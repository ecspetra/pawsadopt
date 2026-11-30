import { OAuth2Client, type TokenPayload } from 'google-auth-library'
import { env } from '../config/env.ts'

const POPUP_REDIRECT_URI = 'postmessage'

const googleClient = new OAuth2Client(
    env.googleClientId,
    env.googleClientSecret,
    POPUP_REDIRECT_URI,
)

export const verifyGoogleAuthCode = async (
    code: string,
): Promise<TokenPayload | null> => {
    const audience = env.googleClientId
    if (!audience) return null

    try {
        const { tokens } = await googleClient.getToken(code)
        if (!tokens.id_token) return null

        const ticket = await googleClient.verifyIdToken({
            idToken: tokens.id_token,
            audience,
        })
        return ticket.getPayload() ?? null
    } catch {
        return null
    }
}

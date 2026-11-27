import { OAuth2Client, type TokenPayload } from 'google-auth-library'
import { env } from '../config/env.ts'

/** The frontend uses the popup auth-code flow, which uses this special redirect URI. */
const POPUP_REDIRECT_URI = 'postmessage'

const googleClient = new OAuth2Client(
    env.googleClientId,
    env.googleClientSecret,
    POPUP_REDIRECT_URI,
)

/**
 * Exchanges an auth code from the Google popup for the signed-in user's
 * verified ID token payload. Returns null if the code is invalid or Google
 * sign-in is not configured.
 */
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

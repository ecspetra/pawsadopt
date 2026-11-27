import type { Location, Path } from 'react-router'

/** Router state set by ProtectedRoute so that logging in leads back to the requested page */
export const createRedirectState = ({ pathname, search, hash }: Location) => ({
    from: { pathname, search, hash },
})

/** Reads untrusted history state (it survives reloads and can come from anywhere) */
export const getRedirectTarget = (state: unknown): Path | undefined => {
    if (typeof state !== 'object' || state === null || !('from' in state)) {
        return undefined
    }

    const { from } = state
    if (
        typeof from !== 'object' ||
        from === null ||
        !('pathname' in from) ||
        typeof from.pathname !== 'string'
    ) {
        return undefined
    }

    return {
        pathname: from.pathname,
        search:
            'search' in from && typeof from.search === 'string'
                ? from.search
                : '',
        hash: 'hash' in from && typeof from.hash === 'string' ? from.hash : '',
    }
}

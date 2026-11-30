import type { Location, Path } from 'react-router'
import { isRecord } from '../lib/guards.ts'

const toOptionalString = (value: unknown) =>
    typeof value === 'string' ? value : ''

export const createRedirectState = ({ pathname, search, hash }: Location) => ({
    from: { pathname, search, hash },
})

export const getRedirectTarget = (state: unknown): Path | undefined => {
    if (!isRecord(state) || !isRecord(state.from)) return undefined

    const { pathname, search, hash } = state.from
    if (typeof pathname !== 'string') return undefined

    return {
        pathname,
        search: toOptionalString(search),
        hash: toOptionalString(hash),
    }
}

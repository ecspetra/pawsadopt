import 'dotenv/config'
import { isIP } from 'node:net'
import { z } from 'zod'

const SECONDS_PER_UNIT = {
    s: 1,
    m: 60,
    h: 60 * 60,
    d: 24 * 60 * 60,
    w: 7 * 24 * 60 * 60,
} as const

type DurationUnit = keyof typeof SECONDS_PER_UNIT

const isDurationUnit = (value: string): value is DurationUnit =>
    Object.hasOwn(SECONDS_PER_UNIT, value)

/** Converts durations such as `90s`, `30m`, `12h`, `7d` or `2w` to seconds. */
const toSeconds = (value: string): number | undefined => {
    const [, amount, unit] = /^(\d+)\s*([a-z])$/i.exec(value.trim()) ?? []
    const normalizedUnit = unit?.toLowerCase()

    return normalizedUnit && isDurationUnit(normalizedUnit)
        ? Number(amount) * SECONDS_PER_UNIT[normalizedUnit]
        : undefined
}

/** Treats `VAR=` (empty) the same as an unset variable. */
const emptyToUndefined = (value: unknown) =>
    typeof value === 'string' && value.trim() === '' ? undefined : value

const optional = <T extends z.ZodType>(schema: T) =>
    z.preprocess(emptyToUndefined, schema.optional())

const durationInSeconds = (defaultValue: string) =>
    z
        .preprocess(emptyToUndefined, z.string().default(defaultValue))
        .transform(toSeconds)
        .pipe(
            z
                .number({ error: 'Expected a duration such as 30m, 12h or 7d' })
                .int()
                .positive(),
        )

/** Express' named subnets; see https://expressjs.com/en/guide/behind-proxies.html */
const TRUST_PROXY_PRESETS = ['loopback', 'linklocal', 'uniquelocal']

/** An IP address, a CIDR range (`10.0.0.0/8`) or one of the presets. */
const isTrustedProxyEntry = (entry: string) => {
    if (TRUST_PROXY_PRESETS.includes(entry)) return true

    const [address = '', prefix, ...rest] = entry.split('/')
    const version = isIP(address)

    if (version === 0 || rest.length > 0) return false
    if (prefix === undefined) return true

    return /^\d+$/.test(prefix) && Number(prefix) <= (version === 4 ? 32 : 128)
}

export type TrustProxySetting = false | number | string[]

/**
 * Parses TRUST_PROXY into Express' `trust proxy` setting: `false` (default,
 * clients connect directly), the number of proxy hops in front of the app,
 * or a comma-separated list of trusted proxy IPs/CIDRs/presets.
 * `true` is rejected: it would let any client spoof its IP via X-Forwarded-For.
 */
const toTrustProxySetting = (value: string): TrustProxySetting | undefined => {
    const normalized = value.trim().toLowerCase()

    if (normalized === 'false') return false
    if (/^\d+$/.test(normalized)) return Number(normalized)

    const entries = normalized
        .split(',')
        .map((entry) => entry.trim())
        .filter(Boolean)

    return entries.length > 0 && entries.every(isTrustedProxyEntry)
        ? entries
        : undefined
}

const trustProxy = z
    .preprocess(emptyToUndefined, z.string().default('false'))
    .transform(toTrustProxySetting)
    .pipe(
        z.custom<TrustProxySetting>((value) => value !== undefined, {
            error: 'Expected false, a number of proxy hops (e.g. 1) or a comma-separated list of proxy IPs/CIDRs',
        }),
    )

const envSchema = z.object({
    NODE_ENV: optional(z.string()),
    PORT: z.preprocess(
        emptyToUndefined,
        z.coerce.number().int().min(1).max(65535).default(5001),
    ),
    TRUST_PROXY: trustProxy,
    DATABASE_URL: z.string().min(1),
    JWT_SECRET: z
        .string()
        .min(32, 'Use a random secret of at least 32 characters'),
    JWT_EXPIRES_IN: durationInSeconds('7d'),
    GOOGLE_CLIENT_ID: optional(z.string()),
    GOOGLE_CLIENT_SECRET: optional(z.string()),
    SENDGRID_API_KEY: optional(z.string()),
    MAIL_FROM: optional(z.string()),
    FRONTEND_URL: optional(z.url()),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
    throw new Error(
        `Invalid environment variables:\n${z.prettifyError(parsed.error)}`,
    )
}

const { data } = parsed

/** Validated configuration. Read settings from here, not from `process.env`. */
export const env = {
    isProduction: data.NODE_ENV === 'production',
    isDevelopment: data.NODE_ENV === 'development',
    port: data.PORT,
    trustProxy: data.TRUST_PROXY,
    databaseUrl: data.DATABASE_URL,
    jwtSecret: data.JWT_SECRET,
    jwtExpiresInSeconds: data.JWT_EXPIRES_IN,
    googleClientId: data.GOOGLE_CLIENT_ID,
    googleClientSecret: data.GOOGLE_CLIENT_SECRET,
    sendgridApiKey: data.SENDGRID_API_KEY,
    mailFrom: data.MAIL_FROM,
    frontendUrl: data.FRONTEND_URL,
} as const

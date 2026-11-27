import sgMail from '@sendgrid/mail'
import { env } from '../config/env.ts'

if (env.sendgridApiKey) sgMail.setApiKey(env.sendgridApiKey)

const HTML_ESCAPES: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
}

/** Escapes text interpolated into email HTML. */
export const escapeHtml = (text: string) =>
    text.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char)

export const sendMail = async (
    to: string,
    subject: string,
    html: string,
): Promise<void> => {
    if (env.sendgridApiKey && env.mailFrom) {
        await sgMail.send({ from: env.mailFrom, to, subject, html })
        return
    }

    if (env.isProduction) {
        throw new Error('Email is not configured (SENDGRID_API_KEY, MAIL_FROM)')
    }

    // Outside production, print instead of failing so email flows work without SendGrid.
    console.info(
        `[mail] SendGrid is not configured, printing instead.\nTo: ${to}\nSubject: ${subject}\n${html}`,
    )
}

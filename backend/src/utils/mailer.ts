import sgMail from '@sendgrid/mail'

sgMail.setApiKey(process.env.SENDGRID_API_KEY ?? '')

export const sendMail = (to: string, subject: string, html: string) =>
    sgMail.send({ from: process.env.MAIL_FROM!, to, subject, html })

import { twMerge } from 'tailwind-merge'

export type ClassValue = string | false | null | undefined

export const cn = (...classes: ClassValue[]) =>
    twMerge(classes.filter(Boolean).join(' '))

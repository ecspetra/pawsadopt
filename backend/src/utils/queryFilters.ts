export const inList = <T>(values: T[] | undefined) => values && { in: values }

export const containsText = (text: string | undefined) =>
    text ? { contains: text, mode: 'insensitive' as const } : undefined

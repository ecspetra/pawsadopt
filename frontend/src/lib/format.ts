export const plural = (count: number, word: string) =>
    `${count} ${count === 1 ? word : `${word}s`}`

export const formatAge = (dateOfBirth: string) => {
    const birth = new Date(dateOfBirth)
    const now = new Date()

    let months =
        (now.getFullYear() - birth.getUTCFullYear()) * 12 +
        (now.getMonth() - birth.getUTCMonth())

    if (now.getDate() < birth.getUTCDate()) months -= 1

    if (months < 1) return 'Less than a month'
    if (months < 12) return plural(months, 'month')
    return plural(Math.floor(months / 12), 'year')
}

const DATE_FORMAT: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
}

export const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', DATE_FORMAT)

export const formatCalendarDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
        ...DATE_FORMAT,
        timeZone: 'UTC',
    })

export const formatMonthYear = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
    })

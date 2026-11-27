const plural = (count: number, word: string) =>
    `${count} ${count === 1 ? word : `${word}s`}`

/**
 * Date-only fields (date of birth, date of intake) are stored as UTC midnight.
 * Reading them in local time would show the previous day west of UTC.
 */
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

/** For timestamps such as createdAt / updatedAt */
export const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', DATE_FORMAT)

/** For date-only values, see formatAge */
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

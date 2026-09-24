const plural = (count: number, word: string) =>
    `${count} ${count === 1 ? word : `${word}s`}`

export const formatAge = (dateOfBirth: string): string => {
    const birth = new Date(dateOfBirth)
    const now = new Date()

    let months =
        (now.getFullYear() - birth.getFullYear()) * 12 +
        (now.getMonth() - birth.getMonth())

    // The current month doesn't count until the birth day is reached
    if (now.getDate() < birth.getDate()) {
        months -= 1
    }

    if (months < 1) {
        return 'Less than a month'
    }

    if (months < 12) {
        return plural(months, 'month')
    }

    return plural(Math.floor(months / 12), 'year')
}

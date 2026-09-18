export const formatAge = (dateOfBirth: string): string => {
    const birth = new Date(dateOfBirth)
    const now = new Date()

    let years = now.getFullYear() - birth.getFullYear()

    const hadBirthdayThisYear =
        now.getMonth() > birth.getMonth() ||
        (now.getMonth() === birth.getMonth() &&
            now.getDate() >= birth.getDate())

    if (!hadBirthdayThisYear) {
        years -= 1
    }

    if (years <= 0) {
        return 'Less than a year old'
    }

    return `${years} ${years === 1 ? 'year' : 'years'}`
}

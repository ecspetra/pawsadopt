// "Sep 29, 2026"
export const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    })

// "September 2026"
export const formatMonthYear = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
    })

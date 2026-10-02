export const getPageItems = (page: number, totalPages: number) => {
    const start = Math.max(1, Math.min(page - 1, totalPages - 2))
    const end = Math.min(totalPages, Math.max(page + 1, 3))

    const pages = new Set([1, totalPages])
    for (let p = start; p <= end; p++) pages.add(p)

    const sorted = [...pages].sort((a, b) => a - b)
    const items: (number | 'gap')[] = []

    sorted.forEach((p, i) => {
        const gap = i > 0 ? p - sorted[i - 1] - 1 : 0
        if (gap === 1) items.push(p - 1)
        if (gap > 1) items.push('gap')
        items.push(p)
    })

    return items
}

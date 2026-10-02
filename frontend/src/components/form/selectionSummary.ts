export const getSelectionSummary = (
    selected: readonly string[],
    placeholder: string,
) => {
    if (selected.length === 0) return placeholder
    if (selected.length <= 2) return selected.join(', ')
    return `${selected.length} selected`
}

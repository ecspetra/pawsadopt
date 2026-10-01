// Joins class names and drops the empty ones, so `cond && 'class'` never leaves "false" in the DOM
export const cn = (...classes: (string | false | null | undefined)[]) =>
    classes.filter(Boolean).join(' ')

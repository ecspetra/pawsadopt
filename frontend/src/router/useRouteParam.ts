import { useParams } from 'react-router'

export const useRouteParam = (name: string) => {
    const value = useParams()[name]
    if (value === undefined) {
        throw new Error(`Route param "${name}" is not defined by this route`)
    }
    return value
}

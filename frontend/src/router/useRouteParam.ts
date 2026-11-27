import { useParams } from 'react-router'

/** For params that are part of the route pattern, so a missing value is a routing bug */
export const useRouteParam = (name: string) => {
    const value = useParams()[name]
    if (value === undefined) {
        throw new Error(`Route param "${name}" is not defined by this route`)
    }
    return value
}

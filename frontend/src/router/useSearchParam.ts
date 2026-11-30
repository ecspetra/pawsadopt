import { useSearchParams } from 'react-router'

export const useSearchParam = (name: string) => {
    const [searchParams] = useSearchParams()
    return searchParams.get(name)
}

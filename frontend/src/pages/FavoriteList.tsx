import { useEffect, useState } from 'react'
import type { FavoriteListItem } from '../lib/types.ts'
import { apiGet } from '../lib/api.ts'

const FavoriteList = () => {
    const [animals, setAnimals] = useState<FavoriteListItem[]>([])

    const getFavoriteList = async () => {
        try {
            const res = await apiGet<{
                data: { favorites: FavoriteListItem[] }
            }>('/favorite')
            setAnimals(res.data.favorites)
        } catch {
            setAnimals([])
        }
    }

    useEffect(() => {
        getFavoriteList()
    }, [])

    return (
        <div className="mx-auto max-w-sm px-4 py-16">
            {animals.map((animal) => (
                <div key={animal.id}>{animal.id}</div>
            ))}
        </div>
    )
}

export default FavoriteList

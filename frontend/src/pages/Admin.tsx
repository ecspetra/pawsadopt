import { useEffect, useState } from 'react'
import { apiGet } from '../lib/api.ts'
import type { Animal, User } from '../lib/types.ts'

const Admin = () => {
    const [users, setUsers] = useState<User[]>([])
    const [animals, setAnimals] = useState<Animal[]>([])

    const getAllUsers = async () => {
        try {
            const res = await apiGet<{ data: { users: User[] } }>(
                '/admin/users',
            )
            setUsers(res.data.users)
        } catch {
            setUsers([])
        }
    }

    const getAllAnimals = async () => {
        try {
            const res = await apiGet<{ data: { animals: Animal[] } }>(
                '/animals',
            )
            setAnimals(res.data.animals)
        } catch {
            setAnimals([])
        }
    }

    useEffect(() => {
        getAllUsers()
        getAllAnimals()
    }, [])

    return (
        <div className="mx-auto max-w-sm px-4 py-16">
            {users.map((user) => (
                <div key={user.id}>{user.name}</div>
            ))}
            {animals.map((animal) => (
                <div key={animal.id}>{animal.name}</div>
            ))}
        </div>
    )
}

export default Admin

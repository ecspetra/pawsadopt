export interface AuthUser {
    id: string
    name: string
    email: string
    isAdmin: boolean
}

export interface Animal {
    id: string
    name: string
    dateOfBirth: string
    type: string
    color: string
    location: string
    preferableFood: string[]
    friendlyWithAnimals: string[]
    friendlyWithGroups: string[]
    description: string
    isNeuteredOrSprayed: boolean
    isPlayful: boolean
    createdBy: string
}

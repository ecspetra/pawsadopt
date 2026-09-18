export interface AuthUser {
    id: string
    name: string
    email: string
    isAdmin: boolean
}

export interface User {
    id: string
    name: string
    email: string
    password: string
    isAdmin: boolean
    createdAt: string
    favoriteList: FavoriteListItem[]
    animals: Animal[]
}

export interface Animal {
    id: string
    imgSrc: string
    name: string
    dateOfBirth: string
    dateOfIntake: string
    type: string
    color: string
    location: string
    status: AdoptionStatus
    preferableFood: string[]
    friendlyWithAnimals: string[]
    friendlyWithGroups: string[]
    description: string
    isNeuteredOrSprayed: boolean
    isPlayful: boolean
    createdBy: string
}

export interface FavoriteListItem {
    id: string
    userId: string
    animalId: string
    createdAt: string
}

export const ADOPTION_STATUSES = [
    'Available',
    'Request Submitted',
    'Pending',
    'Adopted',
] as const

export type AdoptionStatus = (typeof ADOPTION_STATUSES)[number]

export const ADOPTION_LOCATIONS = [
    'Downtown Shelter',
    'Westside Rescue',
    'North Valley Center',
    'Eastside Animal Center',
    'Riverside Shelter',
    'Greenfield Rescue',
    'Lakeside Animal Center',
    'Hillside Shelter',
    'Sunset Rescue',
    'Maplewood Animal Center',
    'Parkview Shelter',
    'Cedar Grove Rescue',
    'Harbor Side Shelter',
    'Meadowbrook Center',
    'Oakwood Animal Rescue',
] as const

export type AdoptionLocations = (typeof ADOPTION_LOCATIONS)[number]

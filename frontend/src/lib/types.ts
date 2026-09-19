import type { AnimalType } from '@cat-shelter/shared'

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
    type: AnimalType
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

export interface AdoptionListItem {
    id: string
    userId: string
    animalId: string
    userPhone: string
    hasOtherPets: boolean
    status: string
    message: string
    createdAt: string
    updatedAt: string
    reviewedBy: string
    reviewNote: string
}

export const ADOPTION_STATUSES = [
    'Available',
    'Pending',
    'Adopted',
    'Rejected',
] as const

export type AdoptionStatus = (typeof ADOPTION_STATUSES)[number]

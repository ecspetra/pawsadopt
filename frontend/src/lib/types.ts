import type {
    AdoptionRequestStatus,
    AdoptionStatus,
    AnimalSex,
    AnimalType,
} from './constants.ts'
import type { ReactNode } from 'react'

export interface AuthUser {
    id: string
    firstName: string
    lastName: string
    email: string
    isAdmin: boolean
    imgSrc: string
    createdAt: string
}

export interface User {
    id: string
    firstName: string
    lastName: string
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
    sex: AnimalSex
    color: string
    location: string
    price: number
    size: number
    status: AdoptionStatus
    preferableFood: string[]
    friendlyWithAnimals: string[]
    friendlyWithGroups: string[]
    description: string
    isNeuteredOrSprayed: boolean
    isVaccinated: boolean
    isMicrochipped: boolean
    isHouseTrained: boolean
    isPlayful: boolean
    createdBy: string | null
    updatedAt: string
    isInFavoriteListForCurrentUser?: boolean
    isInAdoptionListForCurrentUser?: boolean
}

export interface FavoriteListItem {
    id: string
    userId: string
    animalId: string
    createdAt: string
    animal: Animal
}

export interface AdoptionListItem {
    id: string
    userFirstName: string
    userLastName: string
    userEmail: string
    userPhone: string
    userAddress: string
    hasOtherPets: boolean
    status: AdoptionRequestStatus
    message: string
    createdAt: string
    updatedAt: string
    reviewedBy: string | null
    reviewNote: string | null
    user: {
        id: string
        firstName: string
        lastName: string
        email: string
    }
    animal: Animal
}

export interface StatisticsItem {
    name: string
    count: number
    icon: ReactNode
    description: string
}

export interface Pagination {
    page: number
    limit: number
    total: number
    totalPages: number
}

export type UploadImageResponse = { data: { imgSrc: string } }

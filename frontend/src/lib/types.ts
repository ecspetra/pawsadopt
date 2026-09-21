import type { AnimalType } from '@cat-shelter/shared'
import type { ReactNode } from 'react'

export interface AuthUser {
    id: string
    firstName: string
    lastName: string
    email: string
    isAdmin: boolean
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
    color: string
    location: string
    price: number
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
    userPhone: string
    hasOtherPets: boolean
    status: AdoptionRequestStatus
    message: string
    createdAt: string
    updatedAt: string
    reviewedBy: string
    reviewNote: string
    user: { id: true; name: true; email: true }
    animal: Animal
}

export interface StatisticsItem {
    name: string
    count: number
    icon: ReactNode
    description: string
}

export const ADOPTION_STATUS = [
    'Available',
    'Pending',
    'Adopted',
    'Rejected',
] as const

export type AdoptionStatus = (typeof ADOPTION_STATUS)[number]

export const ADOPTION_REQUEST_STATUS = [
    'Pending',
    'Approved',
    'Rejected',
] as const

export type AdoptionRequestStatus = (typeof ADOPTION_REQUEST_STATUS)[number]

export interface Pagination {
    page: number
    limit: number
    total: number
    totalPages: number
}

import type {
    AdoptionRequestStatus,
    AdoptionStatus,
    AnimalSex,
    AnimalType,
    FriendlyGroup,
} from './constants.ts'

/** GET /auth/me */
export interface AuthUser {
    id: string
    firstName: string
    lastName: string
    email: string
    isAdmin: boolean
    imgSrc: string
    createdAt: string
    hasPassword: boolean
    /** New email waiting to be confirmed from its inbox, if any */
    pendingEmail: string | null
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
    friendlyWithAnimals: AnimalType[]
    friendlyWithGroups: FriendlyGroup[]
    description: string
    isNeuteredOrSprayed: boolean
    isVaccinated: boolean
    isMicrochipped: boolean
    isHouseTrained: boolean
    isPlayful: boolean
    createdBy: string | null
    createdAt: string
    updatedAt: string
}

/** Animal as returned by endpoints that know the current user: animal list, details and favorites */
export interface AnimalWithUserState extends Animal {
    isInFavoriteListForCurrentUser: boolean
    isInAdoptionListForCurrentUser: boolean
}

export interface FavoriteListItem {
    id: string
    userId: string
    animalId: string
    createdAt: string
    animal: AnimalWithUserState
}

export interface AdoptionRequest {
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
    user: Pick<AuthUser, 'id' | 'firstName' | 'lastName' | 'email'>
    animal: Animal
}

export interface PaginationInfo {
    page: number
    limit: number
    total: number
    totalPages: number
}

export interface AdminStatistics {
    allAnimalsCount: number
    catsCount: number
    catsAdoptionRequestsCount: number
    dogsCount: number
    dogsAdoptionRequestsCount: number
    pendingAdoptionRequestsCount: number
}

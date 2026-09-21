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

export type AdoptionLocation = (typeof ADOPTION_LOCATIONS)[number]

export const ANIMAL_TYPES = [
    'Cat',
    'Dog',
    'Hamster',
    'Mouse',
    'Rabbit',
    'Bird',
    'Fish',
    'Reptile',
] as const

export type AnimalType = (typeof ANIMAL_TYPES)[number]

export const FRIENDLY_GROUPS = ['People', 'Children'] as const

export type FriendlyGroup = (typeof FRIENDLY_GROUPS)[number]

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

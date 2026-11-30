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

export const ANIMAL_SEXES = ['Male', 'Female'] as const

export type AnimalSex = (typeof ANIMAL_SEXES)[number]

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

export const AGE_GROUPS = ['Baby', 'Young', 'Adult', 'Senior'] as const
export const SIZE_GROUPS = ['Small', 'Medium', 'Large'] as const
export const ANIMAL_SORT_OPTIONS = [
    'newest',
    'oldest',
    'priceAsc',
    'priceDesc',
] as const

export type AnimalSortOption = (typeof ANIMAL_SORT_OPTIONS)[number]

export const ANIMAL_SORT_FIELDS = [
    'name',
    'type',
    'status',
    'price',
    'dateOfIntake',
    'location',
] as const
export const SORT_DIRECTIONS = ['asc', 'desc'] as const

export const ADOPTION_REQUESTS_SORT_OPTIONS = ['newest', 'oldest'] as const
export type AdoptionRequestsSortOption =
    (typeof ADOPTION_REQUESTS_SORT_OPTIONS)[number]

export const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024

export const ANIMALS_PER_PAGE = 12
export const ADOPTION_REQUESTS_PER_PAGE = 6

export const DEFAULT_ANIMAL_STATUS_FILTER: AdoptionStatus[] = ['Available']

export const FEEDBACK_MESSAGE_DURATION = 2000

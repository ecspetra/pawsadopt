import { z } from 'zod'
import {
    animalFieldsSchema,
    nonEmpty,
    password,
    price,
    searchText,
    signupSchema,
} from '../../../shared/validation.ts'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_REQUEST_STATUS,
    ADOPTION_REQUESTS_SORT_OPTIONS,
    ADOPTION_STATUS,
    AGE_GROUPS,
    ANIMAL_SEXES,
    ANIMAL_SORT_FIELDS,
    ANIMAL_SORT_OPTIONS,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
    isImageMimeType,
    MAX_IMAGE_SIZE,
    SIZE_GROUPS,
    SORT_DIRECTIONS,
} from './constants.ts'

export {
    type AdoptionRequestInput,
    adoptionRequestSchema,
    type AnswerAdoptionRequestInput,
    answerAdoptionRequestSchema,
    type ForgotPasswordInput,
    forgotPasswordSchema,
    isSameEmail,
    type LoginInput,
    loginSchema,
    type SignupInput,
    signupSchema,
} from '../../../shared/validation.ts'

const isEmptyOr = (check: (file: File) => boolean) => (files: FileList) => {
    const file = files.item(0)
    return !file || check(file)
}

const passwordsMatch = {
    check: (data: { newPassword: string; confirmPassword: string }) =>
        data.newPassword === data.confirmPassword,
    params: { path: ['confirmPassword'], message: 'Passwords do not match' },
}

export const resetPasswordSchema = z
    .object({
        newPassword: password,
        confirmPassword: nonEmpty,
    })
    .refine(passwordsMatch.check, passwordsMatch.params)

export const editProfileSchema = signupSchema
    .pick({ firstName: true, lastName: true, email: true })
    .extend({ currentPassword: z.string() })

export const updatePasswordSchema = z
    .object({
        currentPassword: z.string(),
        newPassword: password,
        confirmPassword: nonEmpty,
    })
    .refine(passwordsMatch.check, passwordsMatch.params)
    .refine(
        (data) =>
            !data.currentPassword || data.newPassword !== data.currentPassword,
        {
            path: ['newPassword'],
            message: 'New password must be different from the current one',
        },
    )

export const animalSearchSchema = z.object({
    name: searchText,
    status: z.array(z.enum(ADOPTION_STATUS)).optional(),
    type: z.array(z.enum(ANIMAL_TYPES)).optional(),
    sex: z.array(z.enum(ANIMAL_SEXES)).optional(),
    location: z.array(z.enum(ADOPTION_LOCATIONS)).optional(),
    price: price.optional(),
    friendlyWithGroups: z.array(z.enum(FRIENDLY_GROUPS)).optional(),
    isPlayful: z.boolean().optional(),
    isVaccinated: z.boolean().optional(),
    isNeuteredOrSprayed: z.boolean().optional(),
    isMicrochipped: z.boolean().optional(),
    isHouseTrained: z.boolean().optional(),
    age: z.array(z.enum(AGE_GROUPS)).optional(),
    size: z.array(z.enum(SIZE_GROUPS)).optional(),
    sort: z.enum(ANIMAL_SORT_OPTIONS).optional(),
})

export const adoptionRequestsSearchSchema = z.object({
    name: searchText,
    status: z.array(z.enum(ADOPTION_REQUEST_STATUS)).optional(),
    type: z.array(z.enum(ANIMAL_TYPES)).optional(),
    location: z.array(z.enum(ADOPTION_LOCATIONS)).optional(),
    sort: z.enum(ADOPTION_REQUESTS_SORT_OPTIONS).optional(),
})

export const animalSortBySchema = z.object({
    sortBy: z.enum(ANIMAL_SORT_FIELDS),
    order: z.enum(SORT_DIRECTIONS),
})

export const addAnimalSchema = animalFieldsSchema.extend({
    preferableFood: z
        .string()
        .trim()
        .refine(
            (value) => value.split(',').some((food) => food.trim()),
            'Add at least one food',
        ),
    imgSrc: z
        .instanceof(FileList)
        .refine(
            isEmptyOr((file) => isImageMimeType(file.type)),
            'Select a JPG, PNG or WebP image',
        )
        .refine(
            isEmptyOr((file) => file.size <= MAX_IMAGE_SIZE),
            'The photo must be 5 MB or smaller',
        ),
})

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type EditProfileInput = z.infer<typeof editProfileSchema>
export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>
export type AnimalSearchInput = z.infer<typeof animalSearchSchema>
export type AdoptionRequestsSearchInput = z.infer<
    typeof adoptionRequestsSearchSchema
>
export type AnimalSortByInput = z.infer<typeof animalSortBySchema>
export type AddAnimalInput = z.infer<typeof addAnimalSchema>

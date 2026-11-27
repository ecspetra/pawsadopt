import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_STATUS,
    AGE_GROUPS,
    ANIMAL_SEXES,
    ANIMAL_SORT_FIELDS,
    ANIMAL_SORT_OPTIONS,
    ANIMAL_TYPES,
    DEFAULT_ANIMALS_PAGE_SIZE,
    FRIENDLY_GROUPS,
    SIZE_GROUPS,
    SORT_DIRECTIONS,
} from '../constants.ts'
import { TMP_UPLOADS_URL_PREFIX } from '../utils/uploads.ts'
import { date, listParam, paginationShape, required } from './helpers.ts'

export const addAnimalSchema = z.object({
    name: required,
    dateOfBirth: date,
    dateOfIntake: date,
    type: z.enum(ANIMAL_TYPES),
    sex: z.enum(ANIMAL_SEXES),
    color: required,
    location: z.enum(ADOPTION_LOCATIONS),
    price: z
        .number({ error: 'Enter a price' })
        .int('Must be a whole number')
        .min(0, 'Cannot be negative'),
    preferableFood: z
        .array(z.string().trim().min(1))
        .min(1, 'Add at least one food item'),
    friendlyWithAnimals: z.array(z.enum(ANIMAL_TYPES)),
    friendlyWithGroups: z.array(z.enum(FRIENDLY_GROUPS)),
    description: required,
    isNeuteredOrSprayed: z.boolean(),
    isVaccinated: z.boolean(),
    isMicrochipped: z.boolean(),
    isHouseTrained: z.boolean(),
    size: z
        .number({ error: 'Enter a size' })
        .int('Must be a whole number')
        .min(1, 'Must be at least 1'),
    isPlayful: z.boolean(),
    imgSrc: z.string().startsWith(TMP_UPLOADS_URL_PREFIX).optional(),
})

export const updateAnimalSchema = addAnimalSchema
    .omit({ dateOfIntake: true, imgSrc: true })
    .partial()

export const getAllAnimalsQuery = z.object({
    name: z.string().trim().min(1).optional(),
    status: listParam(z.enum(ADOPTION_STATUS)),
    type: listParam(z.enum(ANIMAL_TYPES)),
    sex: listParam(z.enum(ANIMAL_SEXES)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
    price: listParam(
        z
            .string()
            .min(1)
            .transform(Number)
            .pipe(
                z
                    .number({ error: 'Enter a price' })
                    .int('Must be a whole number')
                    .min(0, 'Cannot be negative'),
            ),
    ),
    friendlyWithAnimals: listParam(z.enum(ANIMAL_TYPES)),
    friendlyWithGroups: listParam(z.enum(FRIENDLY_GROUPS)),
    isNeuteredOrSprayed: z.stringbool().optional(),
    isPlayful: z.stringbool().optional(),
    isVaccinated: z.stringbool().optional(),
    isMicrochipped: z.stringbool().optional(),
    isHouseTrained: z.stringbool().optional(),
    age: listParam(z.enum(AGE_GROUPS)),
    size: listParam(z.enum(SIZE_GROUPS)),
    sort: z.enum(ANIMAL_SORT_OPTIONS).optional(),
    sortBy: z.enum(ANIMAL_SORT_FIELDS).optional(),
    order: z.enum(SORT_DIRECTIONS).optional(),
    createdBy: listParam(z.uuid()),
    ...paginationShape(DEFAULT_ANIMALS_PAGE_SIZE),
})

export const getAnimalsCountQuery = z.object({
    status: listParam(z.enum(ADOPTION_STATUS)),
    type: listParam(z.enum(ANIMAL_TYPES)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
})

export type AddAnimalInput = z.infer<typeof addAnimalSchema>
export type UpdateAnimalInput = z.infer<typeof updateAnimalSchema>
export type GetAllAnimalsQuery = z.infer<typeof getAllAnimalsQuery>
export type GetAnimalsCountQuery = z.infer<typeof getAnimalsCountQuery>

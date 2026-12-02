import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_STATUS,
    AGE_GROUPS,
    ANIMAL_SEXES,
    ANIMAL_SORT_FIELDS,
    ANIMAL_SORT_OPTIONS,
    ANIMAL_TYPES,
    ANIMALS_PAGE_SIZE,
    FRIENDLY_GROUPS,
    SIZE_GROUPS,
    SORT_DIRECTIONS,
} from '../constants.ts'
import { TMP_UPLOADS_URL_PREFIX } from '../utils/uploads.ts'
import {
    animalFieldsSchema,
    listParam,
    paginationShape,
    price,
    searchText,
} from './helpers.ts'

export const addAnimalSchema = animalFieldsSchema.extend({
    preferableFood: z
        .array(z.string().trim().min(1))
        .min(1, 'Add at least one food item'),
    imgSrc: z.string().startsWith(TMP_UPLOADS_URL_PREFIX).optional(),
})

export const updateAnimalSchema = addAnimalSchema
    .omit({ dateOfIntake: true, imgSrc: true })
    .partial()

export const getAllAnimalsQuery = z.object({
    name: searchText,
    status: listParam(z.enum(ADOPTION_STATUS)),
    type: listParam(z.enum(ANIMAL_TYPES)),
    sex: listParam(z.enum(ANIMAL_SEXES)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
    price: listParam(z.string().min(1).transform(Number).pipe(price)),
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
    ...paginationShape(ANIMALS_PAGE_SIZE),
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

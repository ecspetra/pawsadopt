import { z } from 'zod'

export const addFavoriteSchema = z.object({
    id: z.uuid('Enter a valid animal id'),
})

export type AddFavoriteInput = z.infer<typeof addFavoriteSchema>

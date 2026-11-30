import { useMutation, useQueryClient } from '@tanstack/react-query'
import { adminKeys } from '../../../api/admin.ts'
import { animalKeys } from '../../../api/animals.ts'
import { ApiError, apiPost } from '../../../api/client.ts'
import { deleteUpload, uploadImage } from '../../../api/uploads.ts'
import type { AddAnimalInput } from '../../../lib/validation.ts'

const toAnimalPayload = (
    { imgSrc: _files, preferableFood, ...values }: AddAnimalInput,
    imgSrc: string | undefined,
) => ({
    ...values,
    imgSrc,
    preferableFood: preferableFood
        .split(',')
        .map((food) => food.trim())
        .filter(Boolean),
})

const uploadPhoto = async (file: File) => {
    try {
        return await uploadImage(file)
    } catch (error) {
        if (error instanceof ApiError && error.issues.length === 0) {
            throw new ApiError(error.message, error.status, [
                { path: 'imgSrc', message: error.message },
            ])
        }
        throw error
    }
}

const addAnimal = async (values: AddAnimalInput) => {
    const file = values.imgSrc[0]
    const imgSrc = file ? await uploadPhoto(file) : undefined

    try {
        return await apiPost('/animals', toAnimalPayload(values, imgSrc))
    } catch (error) {
        if (imgSrc) await deleteUpload(imgSrc).catch(() => undefined)
        throw error
    }
}

export const useAddAnimal = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: addAnimal,
        onSuccess: () =>
            Promise.all([
                queryClient.invalidateQueries({ queryKey: animalKeys.all }),
                queryClient.invalidateQueries({
                    queryKey: adminKeys.statistics,
                }),
            ]),
    })
}

import { apiDelete, ApiError, apiPost } from '../../../lib/api.ts'
import { uploadImage } from '../../../lib/uploadImage.ts'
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

// Uploads come without a field, but they are always about the photo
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

const removeUpload = async (imgSrc: string) => {
    const fileName = imgSrc.split('/').pop()
    if (!fileName) return

    try {
        await apiDelete(`/uploads/${fileName}`)
    } catch {
        // Not critical: the server's hourly cleanup removes it anyway,
        // and the user should see the original error, not this one
    }
}

// Photo first, then the animal; a failed create doesn't leave the photo behind
export const addAnimal = async (values: AddAnimalInput) => {
    const file = values.imgSrc[0]
    const imgSrc = file ? await uploadPhoto(file) : undefined

    try {
        return await apiPost('/animals', toAnimalPayload(values, imgSrc))
    } catch (error) {
        if (imgSrc) await removeUpload(imgSrc)
        throw error
    }
}

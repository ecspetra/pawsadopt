import { apiPostForm } from './api.ts'
import type { UploadImageResponse } from './types.ts'

// Uploads to the user's tmp folder and returns the path to save on a record
export const uploadImage = async (file: File) => {
    const formData = new FormData()
    formData.append('imgSrc', file)

    const res = await apiPostForm<UploadImageResponse>('/uploads', formData)
    return res.data.imgSrc
}

import { type ApiResponse, apiDelete, apiPostForm } from './client.ts'

/** Uploads to the user's temporary folder; the returned path is attached to a resource afterwards */
export const uploadImage = async (file: File) => {
    const formData = new FormData()
    formData.append('imgSrc', file)

    const { data } = await apiPostForm<ApiResponse<{ imgSrc: string }>>(
        '/uploads',
        formData,
    )
    return data.imgSrc
}

export const deleteUpload = (imgSrc: string) => {
    const fileName = imgSrc.split('/').pop()
    return fileName ? apiDelete(`/uploads/${fileName}`) : Promise.resolve()
}

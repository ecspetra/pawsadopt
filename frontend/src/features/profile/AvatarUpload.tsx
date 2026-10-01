import { useMutation } from '@tanstack/react-query'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera } from '@fortawesome/free-regular-svg-icons'
import { apiPatch } from '../../lib/api.ts'
import { useRefreshCurrentUser } from '../../lib/auth.ts'
import { IMAGE_MIME_TYPES } from '../../lib/constants.ts'
import { uploadImage } from '../../lib/uploadImage.ts'
import type { AuthUser } from '../../lib/types.ts'
import Avatar from '../../components/ui/Avatar.tsx'
import FormError from '../../components/form/FormError.tsx'

const updateProfileImage = async (file: File) => {
    const imgSrc = await uploadImage(file)
    await apiPatch('/auth/me/profileImage', { imgSrc })
}

// Large avatar with a camera button that uploads a new photo right after it's picked
const AvatarUpload = ({ user }: { user: AuthUser }) => {
    const refreshCurrentUser = useRefreshCurrentUser()
    const { mutate, isPending, error } = useMutation({
        mutationFn: updateProfileImage,
        onSuccess: refreshCurrentUser,
    })

    return (
        <>
            <span className="relative">
                <Avatar {...user} size="large" />
                <label className="absolute bottom-0 right-0 flex size-12 cursor-pointer items-center justify-center rounded-full bg-neutral-200 duration-300 hover:bg-neutral-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue">
                    <FontAwesomeIcon icon={faCamera} className="text-lg" />
                    <span className="sr-only">Change photo</span>
                    <input
                        type="file"
                        accept={IMAGE_MIME_TYPES.join(',')}
                        disabled={isPending}
                        className="sr-only"
                        onChange={(event) => {
                            const file = event.target.files?.[0]
                            if (file) mutate(file)
                            // Picking the same file again must fire change again
                            event.target.value = ''
                        }}
                    />
                </label>
            </span>
            <FormError message={error?.message} />
        </>
    )
}

export default AvatarUpload

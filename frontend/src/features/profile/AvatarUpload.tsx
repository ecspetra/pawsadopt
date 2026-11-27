import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera } from '@fortawesome/free-regular-svg-icons'
import { useUpdateProfileImage } from '../../api/auth.ts'
import { IMAGE_MIME_TYPES } from '../../lib/constants.ts'
import type { AuthUser } from '../../lib/types.ts'
import Avatar from '../../components/ui/Avatar.tsx'
import FormError from '../../components/form/FormError.tsx'

const AvatarUpload = ({ user }: { user: AuthUser }) => {
    const { mutate, isPending, error } = useUpdateProfileImage()

    return (
        <>
            <span className="relative">
                <Avatar
                    firstName={user.firstName}
                    lastName={user.lastName}
                    imgSrc={user.imgSrc}
                    size="large"
                />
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

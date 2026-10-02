import { cn } from '../../lib/cn.ts'
import { type AvatarSize, avatarSizeStyles } from './avatarStyles.ts'

interface AvatarProps {
    firstName: string
    lastName: string
    imgSrc?: string | null
    size?: AvatarSize
}

const Avatar = ({
    firstName,
    lastName,
    imgSrc,
    size = 'small',
}: AvatarProps) => {
    const name = `${firstName} ${lastName}`
    const className = cn('flex-none rounded-full', avatarSizeStyles[size])

    if (imgSrc) {
        return (
            <img
                src={imgSrc}
                alt={name}
                className={`${className} object-cover`}
            />
        )
    }

    return (
        <span
            role="img"
            aria-label={name}
            className={`${className} flex items-center justify-center bg-primary-light font-semibold uppercase tracking-wide`}
        >
            {firstName.charAt(0)}
            {lastName.charAt(0)}
        </span>
    )
}

export default Avatar

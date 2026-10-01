import { faHeart } from '@fortawesome/free-solid-svg-icons'
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons'
import { useFavorite } from '../../lib/favorite.ts'
import type { Animal } from '../../lib/types.ts'
import Button from '../../components/ui/Button.tsx'
import type { ButtonSize } from '../../components/ui/buttonStyles.ts'

interface FavoriteButtonProps {
    animal: Animal
    size?: ButtonSize
    classNames?: string
}

// Heart toggle that adds the animal to the favorite list or removes it
const FavoriteButton = ({ animal, size, classNames }: FavoriteButtonProps) => {
    const isFavorite = !!animal.isInFavoriteListForCurrentUser
    const { mutate: toggleFavorite, isPending } = useFavorite(isFavorite)

    return (
        <Button
            variant="secondaryIcon"
            size={size}
            classNames={classNames}
            onClick={() => toggleFavorite(animal.id)}
            isDisabled={isPending}
            icon={isFavorite ? faHeart : faHeartRegular}
            iconClassName={isFavorite ? 'text-red' : undefined}
            aria-label={
                isFavorite
                    ? `Remove ${animal.name} from favorites`
                    : `Add ${animal.name} to favorites`
            }
            aria-pressed={isFavorite}
        />
    )
}

export default FavoriteButton

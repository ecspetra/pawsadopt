import { faHeart } from '@fortawesome/free-solid-svg-icons'
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons'
import { useToggleFavorite } from '../../api/animals.ts'
import type { AnimalWithUserState } from '../../lib/types.ts'
import Button from '../../components/ui/Button.tsx'
import type { ButtonSize } from '../../components/ui/buttonStyles.ts'

interface FavoriteButtonProps {
    animal: Pick<
        AnimalWithUserState,
        'id' | 'name' | 'isInFavoriteListForCurrentUser'
    >
    size?: ButtonSize
    className?: string
}

const FavoriteButton = ({ animal, size, className }: FavoriteButtonProps) => {
    const isFavorite = animal.isInFavoriteListForCurrentUser
    const { mutate: toggleFavorite, isPending } = useToggleFavorite()

    return (
        <Button
            variant="secondaryIcon"
            size={size}
            className={className}
            onClick={() => toggleFavorite({ animalId: animal.id, isFavorite })}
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

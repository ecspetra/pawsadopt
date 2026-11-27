import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons'
import type { AnimalWithUserState } from '../../../lib/types.ts'
import FavoriteButton from '../FavoriteButton.tsx'
import ShareButton from '../ShareButton.tsx'

const AnimalDetailsToolbar = ({ animal }: { animal: AnimalWithUserState }) => (
    <div className="mb-12 flex items-center gap-4 border-b border-b-neutral-200 pb-4">
        <Link
            to="/animals"
            className="mr-auto inline-flex items-center gap-2 text-sm font-medium"
        >
            <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
            Back
        </Link>
        <FavoriteButton animal={animal} />
        <ShareButton animal={animal} />
    </div>
)

export default AnimalDetailsToolbar

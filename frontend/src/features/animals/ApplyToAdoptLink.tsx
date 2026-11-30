import type { AnimalWithUserState } from '../../lib/types.ts'
import ButtonLink from '../../components/ui/ButtonLink.tsx'

interface ApplyToAdoptLinkProps {
    animal: Pick<AnimalWithUserState, 'id' | 'isInAdoptionListForCurrentUser'>
    className?: string
}

const ApplyToAdoptLink = ({ animal, className }: ApplyToAdoptLinkProps) => {
    const hasApplied = animal.isInAdoptionListForCurrentUser

    return (
        <ButtonLink
            to={`/animals/${animal.id}/apply-to-adopt`}
            isDisabled={hasApplied}
            className={className}
        >
            {hasApplied ? 'Applied' : 'Apply to Adopt'}
        </ButtonLink>
    )
}

export default ApplyToAdoptLink

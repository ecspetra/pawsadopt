import type { Animal } from '../../../lib/types.ts'
import Title from '../../../components/ui/Title.tsx'
import ButtonLink from '../../../components/ui/ButtonLink.tsx'

// Call to action box leading to the adoption application
const AdoptCallout = ({ animal }: { animal: Animal }) => (
    <div className="flex flex-col gap-2 rounded-2xl bg-adopt-gradient p-6">
        <Title titleVariant="h3">Take {animal.name} Home</Title>
        <p className="mb-2 text-sm">
            Start your journey with {animal.name} today. Most applications are
            processed within 48 hours.
        </p>
        <ButtonLink
            to={`/animals/${animal.id}/apply-to-adopt`}
            classNames="w-full text-base"
        >
            Apply to Adopt
        </ButtonLink>
        <p className="mt-1 text-center text-xs">
            By clicking apply, you agree to our adoption terms and conditions.
        </p>
    </div>
)

export default AdoptCallout

import type { Animal } from '../../../lib/types.ts'
import Title from '../../../components/ui/Title.tsx'
import TagList from '../../../components/ui/TagList.tsx'
import AnimalDetailsToolbar from './AnimalDetailsToolbar.tsx'
import AnimalHeading from './AnimalHeading.tsx'
import AnimalHealthList from './AnimalHealthList.tsx'
import AnimalFacts from './AnimalFacts.tsx'
import AdoptCallout from './AdoptCallout.tsx'
import { getTraits } from './getTraits.ts'

// Photo and story on the left, key info and the call to action in a sidebar on the right
const AnimalDetails = ({ animal }: { animal: Animal }) => (
    <>
        <AnimalDetailsToolbar animal={animal} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
            <img
                src={animal.imgSrc}
                alt={animal.name}
                decoding="async"
                className="w-full rounded-3xl object-cover"
            />
            <div className="flex flex-col gap-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <AnimalHeading animal={animal} />
                <AnimalHealthList animal={animal} />
                <AdoptCallout animal={animal} />
            </div>
            <div className="flex flex-col gap-6">
                <AnimalFacts animal={animal} />
                <p className="leading-relaxed">{animal.description}</p>
                <TagList items={getTraits(animal)} />
                {animal.preferableFood.length > 0 && (
                    <>
                        <Title titleVariant="h3" classNames="mt-2">
                            Favorite food
                        </Title>
                        <TagList
                            items={animal.preferableFood}
                            variant="outline"
                        />
                    </>
                )}
            </div>
        </div>
    </>
)

export default AnimalDetails

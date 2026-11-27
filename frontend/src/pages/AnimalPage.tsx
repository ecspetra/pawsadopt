import AnimalLoader from '../features/animals/AnimalLoader.tsx'
import AnimalDetails from '../features/animals/details/AnimalDetails.tsx'

const AnimalPage = () => (
    <AnimalLoader notFoundDescription="This animal may have already found a home or been removed from the shelter.">
        {(animal) => <AnimalDetails animal={animal} />}
    </AnimalLoader>
)

export default AnimalPage

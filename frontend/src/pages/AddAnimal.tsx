import PageHeader from '../components/layout/PageHeader.tsx'
import AddAnimalForm from '../features/animals/add/AddAnimalForm.tsx'

const AddAnimal = () => (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <PageHeader
            title="Add an animal"
            description="Fill in the details to list a new animal for adoption."
        />
        <AddAnimalForm />
    </div>
)

export default AddAnimal

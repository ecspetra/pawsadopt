import { FormProvider, useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type AddAnimalInput,
    addAnimalSchema,
} from '../../../lib/validation.ts'
import { ADOPTION_LOCATIONS } from '../../../lib/constants.ts'
import { setServerErrors } from '../../../lib/formErrors.ts'
import FormError from '../../../components/form/FormError.tsx'
import Button from '../../../components/ui/Button.tsx'
import { addAnimal } from './addAnimal.ts'
import PhotoSection from './PhotoSection.tsx'
import BasicInfoSection from './BasicInfoSection.tsx'
import AdoptionSection from './AdoptionSection.tsx'
import HealthSection from './HealthSection.tsx'
import DescriptionSection from './DescriptionSection.tsx'

const fields = Object.keys(addAnimalSchema.shape)

const defaultValues: Partial<AddAnimalInput> = {
    type: 'Cat',
    sex: 'Female',
    location: ADOPTION_LOCATIONS[0],
    price: 0,
    preferableFood: '',
    friendlyWithAnimals: [],
    friendlyWithGroups: [],
    isNeuteredOrSprayed: false,
    isPlayful: false,
    isVaccinated: false,
    isMicrochipped: false,
    isHouseTrained: false,
}

// Owns the form state and submission; each section renders its own fields
const AddAnimalForm = () => {
    const form = useForm<AddAnimalInput>({
        resolver: zodResolver(addAnimalSchema),
        defaultValues,
    })
    const {
        handleSubmit,
        reset,
        setError,
        formState: { errors },
    } = form

    const { mutate, isPending, isSuccess } = useMutation({
        mutationFn: addAnimal,
        onError: (error) => setServerErrors(error, setError, fields),
        onSuccess: () => reset(),
    })

    return (
        <FormProvider {...form}>
            <form
                onSubmit={handleSubmit((values) => mutate(values))}
                noValidate
                className="flex flex-col gap-6"
            >
                <PhotoSection />
                <BasicInfoSection />
                <AdoptionSection />
                <HealthSection />
                <DescriptionSection />
                <div className="flex flex-col gap-3 sm:flex-row-reverse sm:items-center sm:justify-between">
                    <Button
                        type="submit"
                        isLoading={isPending}
                        classNames="sm:min-w-48"
                    >
                        Add animal
                    </Button>
                    <FormError errors={errors} />
                    {isSuccess && (
                        <p
                            role="status"
                            className="rounded-xl bg-primary-light px-4 py-3 text-sm"
                        >
                            Animal added successfully.
                        </p>
                    )}
                </div>
            </form>
        </FormProvider>
    )
}

export default AddAnimalForm

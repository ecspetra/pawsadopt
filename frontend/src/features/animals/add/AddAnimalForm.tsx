import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type AddAnimalInput,
    addAnimalSchema,
} from '../../../lib/validation.ts'
import { setServerErrors } from '../../../lib/formErrors.ts'
import FormError from '../../../components/form/FormError.tsx'
import Button from '../../../components/ui/Button.tsx'
import { useAddAnimal } from './addAnimal.ts'
import { addAnimalDefaultValues } from './addAnimalFormConfig.ts'
import PhotoSection from './PhotoSection.tsx'
import BasicInfoSection from './BasicInfoSection.tsx'
import AdoptionSection from './AdoptionSection.tsx'
import HealthSection from './HealthSection.tsx'
import DescriptionSection from './DescriptionSection.tsx'

const AddAnimalForm = () => {
    const form = useForm<AddAnimalInput>({
        resolver: zodResolver(addAnimalSchema),
        defaultValues: addAnimalDefaultValues,
    })
    const {
        handleSubmit,
        reset,
        setError,
        formState: { errors },
    } = form
    const { mutate, isPending, isSuccess } = useAddAnimal()

    const onSubmit = (values: AddAnimalInput) =>
        mutate(values, {
            onError: (error) =>
                setServerErrors(error, setError, addAnimalSchema),
            onSuccess: () => reset(),
        })

    return (
        <FormProvider {...form}>
            <form
                onSubmit={handleSubmit(onSubmit)}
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
                        className="sm:min-w-48"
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

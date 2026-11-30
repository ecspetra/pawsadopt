import { FormProvider } from 'react-hook-form'
import { addAnimalSchema } from '../../../lib/validation.ts'
import { useZodForm } from '../../../hooks/useZodForm.ts'
import Form from '../../../components/form/Form.tsx'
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
    const form = useZodForm(addAnimalSchema, {
        defaultValues: addAnimalDefaultValues,
    })
    const { mutate, isPending, isSuccess } = useAddAnimal()

    const onSubmit = form.handleSubmit((values) =>
        mutate(values, {
            onError: form.setServerError,
            onSuccess: () => form.reset(),
        }),
    )

    return (
        <FormProvider {...form}>
            <Form onSubmit={onSubmit} className="gap-6">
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
                    <FormError errors={form.formState.errors} />
                    {isSuccess && (
                        <p
                            role="status"
                            className="rounded-xl bg-primary-light px-4 py-3 text-sm"
                        >
                            Animal added successfully.
                        </p>
                    )}
                </div>
            </Form>
        </FormProvider>
    )
}

export default AddAnimalForm

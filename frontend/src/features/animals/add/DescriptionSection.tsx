import { useFormContext } from 'react-hook-form'
import type { AddAnimalInput } from '../../../lib/validation.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import TextAreaField from '../../../components/form/TextAreaField.tsx'

const DescriptionSection = () => {
    const {
        register,
        formState: { errors },
    } = useFormContext<AddAnimalInput>()

    return (
        <FormSection
            title="Description"
            description="Tell adopters about their story, habits and what kind of home would suit them."
        >
            <TextAreaField
                rows={6}
                aria-label="Description"
                error={errors.description?.message}
                {...register('description')}
            />
        </FormSection>
    )
}

export default DescriptionSection

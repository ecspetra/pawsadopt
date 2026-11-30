import type { AddAnimalInput } from '../../../lib/validation.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import TextAreaField from '../../../components/form/TextAreaField.tsx'
import { useFormFields } from '../../../components/form/useFormFields.ts'

const DescriptionSection = () => {
    const field = useFormFields<AddAnimalInput>()

    return (
        <FormSection
            title="Description"
            description="Tell adopters about their story, habits and what kind of home would suit them."
        >
            <TextAreaField
                rows={6}
                aria-label="Description"
                {...field('description')}
            />
        </FormSection>
    )
}

export default DescriptionSection

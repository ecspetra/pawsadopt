import type { AddAnimalInput } from '../../../lib/validation.ts'
import { ADOPTION_LOCATIONS } from '../../../lib/constants.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import TextField from '../../../components/form/TextField.tsx'
import SelectField from '../../../components/form/SelectField.tsx'
import { useFormFields } from '../../../components/form/useFormFields.ts'

const AdoptionSection = () => {
    const field = useFormFields<AddAnimalInput>()

    return (
        <FormSection title="Adoption">
            <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                    label="Location"
                    options={ADOPTION_LOCATIONS}
                    {...field('location')}
                />
                <TextField
                    type="number"
                    label="Adoption fee ($)"
                    min={0}
                    {...field('price', { valueAsNumber: true })}
                />
            </div>
        </FormSection>
    )
}

export default AdoptionSection

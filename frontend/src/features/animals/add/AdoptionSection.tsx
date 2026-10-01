import { useFormContext } from 'react-hook-form'
import type { AddAnimalInput } from '../../../lib/validation.ts'
import { ADOPTION_LOCATIONS } from '../../../lib/constants.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import TextField from '../../../components/form/TextField.tsx'
import SelectField from '../../../components/form/SelectField.tsx'

const AdoptionSection = () => {
    const {
        register,
        formState: { errors },
    } = useFormContext<AddAnimalInput>()

    return (
        <FormSection title="Adoption">
            <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                    label="Location"
                    options={ADOPTION_LOCATIONS}
                    error={errors.location?.message}
                    {...register('location')}
                />
                <TextField
                    type="number"
                    label="Adoption fee ($)"
                    min={0}
                    error={errors.price?.message}
                    {...register('price', { valueAsNumber: true })}
                />
            </div>
        </FormSection>
    )
}

export default AdoptionSection

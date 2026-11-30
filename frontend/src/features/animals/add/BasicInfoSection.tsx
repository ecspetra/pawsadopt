import type { AddAnimalInput } from '../../../lib/validation.ts'
import { ANIMAL_SEXES, ANIMAL_TYPES } from '../../../lib/constants.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import TextField from '../../../components/form/TextField.tsx'
import SelectField from '../../../components/form/SelectField.tsx'
import DateField from '../../../components/form/DateField.tsx'
import { useFormFields } from '../../../components/form/useFormFields.ts'

const BasicInfoSection = () => {
    const field = useFormFields<AddAnimalInput>()

    return (
        <FormSection title="Basic information">
            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    label="Name"
                    className="sm:col-span-2"
                    {...field('name')}
                />
                <SelectField
                    label="Type"
                    options={ANIMAL_TYPES}
                    {...field('type')}
                />
                <SelectField
                    label="Sex"
                    options={ANIMAL_SEXES}
                    {...field('sex')}
                />
                <DateField label="Date of birth" {...field('dateOfBirth')} />
                <DateField label="Date of intake" {...field('dateOfIntake')} />
                <TextField
                    label="Color"
                    placeholder="e.g. Ginger tabby"
                    {...field('color')}
                />
                <TextField
                    type="number"
                    label="Size (lbs)"
                    min={1}
                    {...field('size', { valueAsNumber: true })}
                />
            </div>
        </FormSection>
    )
}

export default BasicInfoSection

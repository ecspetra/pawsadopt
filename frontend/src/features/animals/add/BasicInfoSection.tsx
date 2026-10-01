import { useFormContext } from 'react-hook-form'
import type { AddAnimalInput } from '../../../lib/validation.ts'
import { ANIMAL_SEXES, ANIMAL_TYPES } from '../../../lib/constants.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import FormField from '../../../components/form/FormField.tsx'
import TextField from '../../../components/form/TextField.tsx'
import SelectField from '../../../components/form/SelectField.tsx'
import DateInput from '../../../components/form/DateInput.tsx'

const BasicInfoSection = () => {
    const {
        register,
        formState: { errors },
    } = useFormContext<AddAnimalInput>()

    return (
        <FormSection title="Basic information">
            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    label="Name"
                    error={errors.name?.message}
                    classNames="sm:col-span-2"
                    {...register('name')}
                />
                <SelectField
                    label="Type"
                    options={ANIMAL_TYPES}
                    error={errors.type?.message}
                    {...register('type')}
                />
                <SelectField
                    label="Sex"
                    options={ANIMAL_SEXES}
                    error={errors.sex?.message}
                    {...register('sex')}
                />
                <FormField
                    label="Date of birth"
                    error={errors.dateOfBirth?.message}
                >
                    <DateInput
                        aria-invalid={!!errors.dateOfBirth}
                        {...register('dateOfBirth')}
                    />
                </FormField>
                <FormField
                    label="Date of intake"
                    error={errors.dateOfIntake?.message}
                >
                    <DateInput
                        aria-invalid={!!errors.dateOfIntake}
                        {...register('dateOfIntake')}
                    />
                </FormField>
                <TextField
                    label="Color"
                    placeholder="e.g. Ginger tabby"
                    error={errors.color?.message}
                    {...register('color')}
                />
                <TextField
                    type="number"
                    label="Size (lbs)"
                    min={1}
                    error={errors.size?.message}
                    {...register('size', { valueAsNumber: true })}
                />
            </div>
        </FormSection>
    )
}

export default BasicInfoSection

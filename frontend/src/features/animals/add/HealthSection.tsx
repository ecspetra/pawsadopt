import { useFormContext } from 'react-hook-form'
import type { AddAnimalInput } from '../../../lib/validation.ts'
import { ANIMAL_TYPES, FRIENDLY_GROUPS } from '../../../lib/constants.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import FormFieldset from '../../../components/form/FormFieldset.tsx'
import CheckboxPill from '../../../components/form/CheckboxPill.tsx'
import CheckboxPillGroup from '../../../components/form/CheckboxPillGroup.tsx'
import TextField from '../../../components/form/TextField.tsx'
import { CARE_FLAGS } from './addAnimalFormConfig.ts'

const HealthSection = () => {
    const {
        register,
        formState: { errors },
    } = useFormContext<AddAnimalInput>()

    return (
        <FormSection
            title="Health & personality"
            description="Select everything that applies."
        >
            <FormFieldset legend="Health & behavior">
                <div className="flex flex-wrap gap-2">
                    {CARE_FLAGS.map(({ name, label }) => (
                        <CheckboxPill
                            key={name}
                            label={label}
                            inputProps={register(name)}
                        />
                    ))}
                </div>
            </FormFieldset>
            <CheckboxPillGroup
                legend="Friendly with animals"
                options={ANIMAL_TYPES}
                error={errors.friendlyWithAnimals?.message}
                registration={register('friendlyWithAnimals')}
            />
            <CheckboxPillGroup
                legend="Friendly with people"
                options={FRIENDLY_GROUPS}
                error={errors.friendlyWithGroups?.message}
                registration={register('friendlyWithGroups')}
            />
            <TextField
                label="Preferable food"
                placeholder="Separate with commas, e.g. Chicken, Tuna"
                error={errors.preferableFood?.message}
                {...register('preferableFood')}
            />
        </FormSection>
    )
}

export default HealthSection

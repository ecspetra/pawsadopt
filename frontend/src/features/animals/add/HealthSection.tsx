import { useFormContext } from 'react-hook-form'
import type { AddAnimalInput } from '../../../lib/validation.ts'
import { ANIMAL_TYPES, FRIENDLY_GROUPS } from '../../../lib/constants.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import FormFieldset from '../../../components/form/FormFieldset.tsx'
import FilterPill from '../../../components/form/FilterPill.tsx'
import TextField from '../../../components/form/TextField.tsx'

const CARE_FLAGS = [
    { name: 'isVaccinated', label: 'Vaccinated' },
    { name: 'isNeuteredOrSprayed', label: 'Neutered / spayed' },
    { name: 'isMicrochipped', label: 'Microchipped' },
    { name: 'isHouseTrained', label: 'House trained' },
    { name: 'isPlayful', label: 'Playful' },
] as const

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
                        <FilterPill
                            key={name}
                            label={label}
                            inputProps={register(name)}
                        />
                    ))}
                </div>
            </FormFieldset>
            <FormFieldset
                legend="Friendly with animals"
                error={errors.friendlyWithAnimals?.message}
            >
                <div className="flex flex-wrap gap-2">
                    {ANIMAL_TYPES.map((type) => (
                        <FilterPill
                            key={type}
                            label={type}
                            inputProps={{
                                value: type,
                                ...register('friendlyWithAnimals'),
                            }}
                        />
                    ))}
                </div>
            </FormFieldset>
            <FormFieldset
                legend="Friendly with people"
                error={errors.friendlyWithGroups?.message}
            >
                <div className="flex flex-wrap gap-2">
                    {FRIENDLY_GROUPS.map((group) => (
                        <FilterPill
                            key={group}
                            label={group}
                            inputProps={{
                                value: group,
                                ...register('friendlyWithGroups'),
                            }}
                        />
                    ))}
                </div>
            </FormFieldset>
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

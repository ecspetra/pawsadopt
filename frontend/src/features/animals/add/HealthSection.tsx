import type { AddAnimalInput } from '../../../lib/validation.ts'
import { ANIMAL_TYPES, FRIENDLY_GROUPS } from '../../../lib/constants.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import CheckboxPillGroup from '../../../components/form/CheckboxPillGroup.tsx'
import FlagPills from '../../../components/form/FlagPills.tsx'
import OptionPills from '../../../components/form/OptionPills.tsx'
import TextField from '../../../components/form/TextField.tsx'
import { useFormFields } from '../../../components/form/useFormFields.ts'
import { CARE_FLAGS } from './addAnimalFormConfig.ts'

const HealthSection = () => {
    const field = useFormFields<AddAnimalInput>()
    const { error: animalsError, ...friendlyWithAnimals } = field(
        'friendlyWithAnimals',
    )
    const { error: groupsError, ...friendlyWithGroups } =
        field('friendlyWithGroups')

    return (
        <FormSection
            title="Health & personality"
            description="Select everything that applies."
        >
            <CheckboxPillGroup legend="Health & behavior">
                <FlagPills<AddAnimalInput> flags={CARE_FLAGS} />
            </CheckboxPillGroup>
            <CheckboxPillGroup
                legend="Friendly with animals"
                error={animalsError}
            >
                <OptionPills
                    options={ANIMAL_TYPES}
                    registration={friendlyWithAnimals}
                />
            </CheckboxPillGroup>
            <CheckboxPillGroup
                legend="Friendly with people"
                error={groupsError}
            >
                <OptionPills
                    options={FRIENDLY_GROUPS}
                    registration={friendlyWithGroups}
                />
            </CheckboxPillGroup>
            <TextField
                label="Preferable food"
                placeholder="Separate with commas, e.g. Chicken, Tuna"
                {...field('preferableFood')}
            />
        </FormSection>
    )
}

export default HealthSection

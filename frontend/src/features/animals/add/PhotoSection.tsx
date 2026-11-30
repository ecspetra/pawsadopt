import { useFormContext, useWatch } from 'react-hook-form'
import type { AddAnimalInput } from '../../../lib/validation.ts'
import { IMAGE_MIME_TYPES } from '../../../lib/constants.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import FileDropzone from '../../../components/form/FileDropzone.tsx'
import { useFormFields } from '../../../components/form/useFormFields.ts'

const PhotoSection = () => {
    const field = useFormFields<AddAnimalInput>()
    const { control } = useFormContext<AddAnimalInput>()
    const photo = useWatch({ control, name: 'imgSrc' })?.[0]

    return (
        <FormSection
            title="Photo"
            description="A clear, friendly photo helps the animal find a home faster."
        >
            <FileDropzone
                accept={IMAGE_MIME_TYPES.join(',')}
                aria-label="Photo"
                file={photo}
                {...field('imgSrc')}
            />
        </FormSection>
    )
}

export default PhotoSection

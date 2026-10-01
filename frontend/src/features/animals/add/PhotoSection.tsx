import { useFormContext, useWatch } from 'react-hook-form'
import type { AddAnimalInput } from '../../../lib/validation.ts'
import { IMAGE_MIME_TYPES } from '../../../lib/constants.ts'
import FormSection from '../../../components/form/FormSection.tsx'
import FormField from '../../../components/form/FormField.tsx'
import FileDropzone from '../../../components/form/FileDropzone.tsx'

const PhotoSection = () => {
    const {
        register,
        control,
        formState: { errors },
    } = useFormContext<AddAnimalInput>()
    const photo = useWatch({ control, name: 'imgSrc' })?.[0]

    return (
        <FormSection
            title="Photo"
            description="A clear, friendly photo helps the animal find a home faster."
        >
            <FormField error={errors.imgSrc?.message}>
                <FileDropzone
                    accept={IMAGE_MIME_TYPES.join(',')}
                    aria-invalid={!!errors.imgSrc}
                    aria-label="Photo"
                    file={photo}
                    {...register('imgSrc')}
                />
            </FormField>
        </FormSection>
    )
}

export default PhotoSection

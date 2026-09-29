import { useForm, useWatch } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { type AddAnimalInput, addAnimalSchema } from '../lib/validation.ts'
import {
    ADOPTION_LOCATIONS,
    ANIMAL_SEXES,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
    IMAGE_MIME_TYPES,
} from '../lib/constants.ts'
import { apiDelete, ApiError, apiPost, apiPostForm } from '../lib/api.ts'
import type { ReactNode } from 'react'
import FormField, {
    FormError,
    FormFieldset,
    inputClassName,
} from '../components/Elements/FormField.tsx'
import FilterPill from '../components/Elements/FilterPill.tsx'
import { setServerErrors } from '../lib/formErrors.ts'
import Select from '../components/Elements/Select.tsx'
import Loader from '../components/Elements/Loader.tsx'
import type { UploadImageResponse } from '../lib/types.ts'
import Title from '../components/Elements/Title.tsx'
import Button from '../components/Elements/Button.tsx'
import FileDropzone from '../components/Elements/FileDropzone.tsx'
import DateInput from '../components/Elements/DateInput.tsx'

const toAnimalPayload = ({
    imgSrc: _files,
    preferableFood,
    ...values
}: AddAnimalInput) => ({
    ...values,
    preferableFood: preferableFood
        .split(',')
        .map((food) => food.trim())
        .filter(Boolean),
})

const addAnimal = async (values: AddAnimalInput) => {
    const file = values.imgSrc[0]
    let imgSrc: string | undefined

    if (file) {
        const formData = new FormData()
        formData.append('imgSrc', file)

        try {
            const res = await apiPostForm<UploadImageResponse>(
                '/uploads',
                formData,
            )
            imgSrc = res.data.imgSrc
        } catch (error) {
            // multer errors (not an image, too big) have no field, but they are about the photo
            if (error instanceof ApiError && error.issues.length === 0) {
                throw new ApiError(error.message, error.status, [
                    { path: 'imgSrc', message: error.message },
                ])
            }
            throw error
        }
    }

    try {
        return await apiPost('/animals', { ...toAnimalPayload(values), imgSrc })
    } catch (error) {
        if (imgSrc) {
            const fileName = imgSrc.split('/').pop()

            if (fileName) {
                try {
                    await apiDelete(`/uploads/${fileName}`)
                } catch {
                    // Not critical: the server's hourly cleanup removes it anyway,
                    // and the user should see the original error, not this one
                }
            }
        }
        throw error
    }
}

const fields = Object.keys(addAnimalSchema.shape)

const careFlags = [
    { name: 'isVaccinated', label: 'Vaccinated' },
    { name: 'isNeuteredOrSprayed', label: 'Neutered / spayed' },
    { name: 'isMicrochipped', label: 'Microchipped' },
    { name: 'isHouseTrained', label: 'House trained' },
    { name: 'isPlayful', label: 'Playful' },
] as const

interface FormSectionProps {
    title: string
    description?: string
    children: ReactNode
}

const FormSection = ({ title, description, children }: FormSectionProps) => (
    <section className="flex flex-col gap-5 rounded-2xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-col gap-1">
            <Title titleVariant="h3">{title}</Title>
            {description && (
                <p className="text-sm text-neutral-500">{description}</p>
            )}
        </div>
        {children}
    </section>
)

const AddAnimal = () => {
    const {
        register,
        handleSubmit,
        reset,
        setError,
        control,
        formState: { errors },
    } = useForm<AddAnimalInput>({
        resolver: zodResolver(addAnimalSchema),
        defaultValues: {
            type: 'Cat',
            sex: 'Female',
            location: ADOPTION_LOCATIONS[0],
            price: 0,
            preferableFood: '',
            friendlyWithAnimals: [],
            friendlyWithGroups: [],
            isNeuteredOrSprayed: false,
            isPlayful: false,
            isVaccinated: false,
            isMicrochipped: false,
            isHouseTrained: false,
        },
    })

    const photo = useWatch({ control, name: 'imgSrc' })?.[0]

    const { mutate, isPending, isSuccess } = useMutation({
        mutationFn: addAnimal,
        onError: (error) => setServerErrors(error, setError, fields),
        onSuccess: () => reset(),
    })

    return (
        <div className="mx-auto flex max-w-3xl flex-col gap-8">
            <div className="flex flex-col gap-2">
                <Title titleVariant="h1">Add an animal</Title>
                <p className="text-neutral-500">
                    Fill in the details to list a new animal for adoption.
                </p>
            </div>
            <form
                onSubmit={handleSubmit((values) => mutate(values))}
                noValidate
                className="flex flex-col gap-6"
            >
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

                <FormSection title="Basic information">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                            label="Name"
                            error={errors.name?.message}
                            classNames="sm:col-span-2"
                        >
                            <input
                                type="text"
                                aria-invalid={!!errors.name}
                                className={inputClassName}
                                {...register('name')}
                            />
                        </FormField>
                        <FormField label="Type" error={errors.type?.message}>
                            <Select
                                aria-invalid={!!errors.type}
                                {...register('type')}
                            >
                                {ANIMAL_TYPES.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </Select>
                        </FormField>
                        <FormField label="Sex" error={errors.sex?.message}>
                            <Select
                                aria-invalid={!!errors.sex}
                                {...register('sex')}
                            >
                                {ANIMAL_SEXES.map((sex) => (
                                    <option key={sex} value={sex}>
                                        {sex}
                                    </option>
                                ))}
                            </Select>
                        </FormField>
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
                        <FormField label="Color" error={errors.color?.message}>
                            <input
                                type="text"
                                placeholder="e.g. Ginger tabby"
                                aria-invalid={!!errors.color}
                                className={inputClassName}
                                {...register('color')}
                            />
                        </FormField>
                        <FormField
                            label="Size (lbs)"
                            error={errors.size?.message}
                        >
                            <input
                                type="number"
                                min={1}
                                aria-invalid={!!errors.size}
                                className={inputClassName}
                                {...register('size', { valueAsNumber: true })}
                            />
                        </FormField>
                    </div>
                </FormSection>

                <FormSection title="Adoption">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                            label="Location"
                            error={errors.location?.message}
                        >
                            <Select
                                aria-invalid={!!errors.location}
                                {...register('location')}
                            >
                                {ADOPTION_LOCATIONS.map((location) => (
                                    <option key={location} value={location}>
                                        {location}
                                    </option>
                                ))}
                            </Select>
                        </FormField>
                        <FormField
                            label="Adoption fee ($)"
                            error={errors.price?.message}
                        >
                            <input
                                type="number"
                                min={0}
                                aria-invalid={!!errors.price}
                                className={inputClassName}
                                {...register('price', { valueAsNumber: true })}
                            />
                        </FormField>
                    </div>
                </FormSection>

                <FormSection
                    title="Health & personality"
                    description="Select everything that applies."
                >
                    <FormFieldset legend="Health & behavior">
                        <div className="flex flex-wrap gap-2">
                            {careFlags.map(({ name, label }) => (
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
                    <FormField
                        label="Preferable food"
                        error={errors.preferableFood?.message}
                    >
                        <input
                            type="text"
                            placeholder="Separate with commas, e.g. Chicken, Tuna"
                            aria-invalid={!!errors.preferableFood}
                            className={inputClassName}
                            {...register('preferableFood')}
                        />
                    </FormField>
                </FormSection>

                <FormSection
                    title="Description"
                    description="Tell adopters about their story, habits and what kind of home would suit them."
                >
                    <FormField error={errors.description?.message}>
                        <textarea
                            rows={6}
                            aria-label="Description"
                            aria-invalid={!!errors.description}
                            className={`${inputClassName} h-auto resize-y`}
                            {...register('description')}
                        />
                    </FormField>
                </FormSection>

                <div className="flex flex-col gap-3 sm:flex-row-reverse sm:items-center sm:justify-between">
                    <Button
                        type="submit"
                        isDisabled={isPending}
                        classNames="sm:min-w-48"
                    >
                        {isPending ? <Loader /> : 'Add animal'}
                    </Button>
                    <div>
                        <FormError errors={errors} />
                        {isSuccess && (
                            <p
                                role="status"
                                className="rounded-xl bg-primary-light px-4 py-3 text-sm"
                            >
                                Animal added successfully.
                            </p>
                        )}
                    </div>
                </div>
            </form>
        </div>
    )
}

export default AddAnimal

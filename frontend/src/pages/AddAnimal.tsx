import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
    addAnimalSchema,
    ADOPTION_LOCATIONS,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
} from '@cat-shelter/shared'
import { apiPostForm } from '../lib/api.ts'
import FormField, { inputClassName } from '../components/Elements/FormField.tsx'

const formSchema = addAnimalSchema.extend({
    image: z
        .instanceof(FileList)
        .refine(
            (files) => files.length === 0 || files[0].type.startsWith('image/'),
            'Select an image file',
        ),
})

type AddAnimalFormValues = z.infer<typeof formSchema>

const toFormData = ({ image, ...values }: AddAnimalFormValues) => {
    const formData = new FormData()
    formData.append('name', values.name)
    formData.append('dateOfBirth', new Date(values.dateOfBirth).toISOString())
    formData.append('dateOfIntake', new Date(values.dateOfIntake).toISOString())
    formData.append('type', values.type)
    formData.append('color', values.color)
    formData.append('location', values.location)
    formData.append('price', String(values.price))
    formData.append(
        'preferableFood',
        JSON.stringify(
            values.preferableFood
                .split(',')
                .map((food) => food.trim())
                .filter(Boolean),
        ),
    )
    formData.append(
        'friendlyWithAnimals',
        JSON.stringify(values.friendlyWithAnimals),
    )
    formData.append(
        'friendlyWithGroups',
        JSON.stringify(values.friendlyWithGroups),
    )
    formData.append('description', values.description)
    formData.append('isNeuteredOrSprayed', String(values.isNeuteredOrSprayed))
    formData.append('isPlayful', String(values.isPlayful))
    if (image[0]) {
        formData.append('image', image[0])
    }
    return formData
}

const AddAnimal = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<AddAnimalFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            type: 'Cat',
            location: ADOPTION_LOCATIONS[0],
            price: 0,
            preferableFood: '',
            friendlyWithAnimals: [],
            friendlyWithGroups: [],
            isNeuteredOrSprayed: false,
            isPlayful: false,
        },
    })

    const { mutate, isPending, isSuccess, error } = useMutation({
        mutationFn: (values: AddAnimalFormValues) =>
            apiPostForm('/animals', toFormData(values)),
        onSuccess: () => reset(),
    })

    return (
        <div className="mx-auto max-w-lg px-4 py-16">
            <h1 className="mb-6 text-2xl font-semibold text-neutral-900">
                Add an animal
            </h1>
            <form
                onSubmit={handleSubmit((values) => mutate(values))}
                noValidate
                className="flex flex-col gap-4"
            >
                <FormField label="Name" error={errors.name?.message}>
                    <input
                        type="text"
                        aria-invalid={!!errors.name}
                        className={inputClassName}
                        {...register('name')}
                    />
                </FormField>

                <FormField label="Photo" error={errors.image?.message}>
                    <input
                        type="file"
                        accept="image/*"
                        aria-invalid={!!errors.image}
                        className={inputClassName}
                        {...register('image')}
                    />
                </FormField>

                <FormField
                    label="Date of birth"
                    error={errors.dateOfBirth?.message}
                >
                    <input
                        type="date"
                        aria-invalid={!!errors.dateOfBirth}
                        className={inputClassName}
                        {...register('dateOfBirth')}
                    />
                </FormField>

                <FormField
                    label="Date of intake"
                    error={errors.dateOfIntake?.message}
                >
                    <input
                        type="date"
                        aria-invalid={!!errors.dateOfIntake}
                        className={inputClassName}
                        {...register('dateOfIntake')}
                    />
                </FormField>

                <FormField label="Type" error={errors.type?.message}>
                    <select className={inputClassName} {...register('type')}>
                        {ANIMAL_TYPES.map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </select>
                </FormField>

                <FormField label="Color" error={errors.color?.message}>
                    <input
                        type="text"
                        aria-invalid={!!errors.color}
                        className={inputClassName}
                        {...register('color')}
                    />
                </FormField>

                <FormField label="Location" error={errors.location?.message}>
                    <select
                        className={inputClassName}
                        {...register('location')}
                    >
                        {ADOPTION_LOCATIONS.map((location) => (
                            <option key={location} value={location}>
                                {location}
                            </option>
                        ))}
                    </select>
                </FormField>

                <FormField label="Price" error={errors.price?.message}>
                    <input
                        type="number"
                        aria-invalid={!!errors.price}
                        className={inputClassName}
                        {...register('price', { valueAsNumber: true })}
                    />
                </FormField>

                <FormField
                    label="Preferable food (comma separated)"
                    error={errors.preferableFood?.message}
                >
                    <input
                        type="text"
                        className={inputClassName}
                        {...register('preferableFood')}
                    />
                </FormField>

                <fieldset className="flex flex-col gap-2">
                    <legend className="text-sm text-neutral-600">
                        Friendly with (animals)
                    </legend>
                    <div className="flex flex-wrap gap-3">
                        {ANIMAL_TYPES.map((type) => (
                            <label
                                key={type}
                                className="flex items-center gap-1.5 text-sm"
                            >
                                <input
                                    type="checkbox"
                                    value={type}
                                    {...register('friendlyWithAnimals')}
                                />
                                {type}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="flex flex-col gap-2">
                    <legend className="text-sm text-neutral-600">
                        Friendly with (groups)
                    </legend>
                    <div className="flex flex-wrap gap-3">
                        {FRIENDLY_GROUPS.map((group) => (
                            <label
                                key={group}
                                className="flex items-center gap-1.5 text-sm"
                            >
                                <input
                                    type="checkbox"
                                    value={group}
                                    {...register('friendlyWithGroups')}
                                />
                                {group}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <FormField
                    label="Description"
                    error={errors.description?.message}
                >
                    <textarea
                        rows={4}
                        aria-invalid={!!errors.description}
                        className={inputClassName}
                        {...register('description')}
                    />
                </FormField>

                <label className="flex items-center gap-1.5 text-sm">
                    <input
                        type="checkbox"
                        {...register('isNeuteredOrSprayed')}
                    />
                    Neutered / spayed
                </label>

                <label className="flex items-center gap-1.5 text-sm">
                    <input type="checkbox" {...register('isPlayful')} />
                    Playful
                </label>

                <button
                    type="submit"
                    disabled={isPending}
                    className="rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                >
                    {isPending ? 'Adding…' : 'Add animal'}
                </button>
                {error && (
                    <p role="alert" className="text-sm text-red-600">
                        {error.message}
                    </p>
                )}
                {isSuccess && (
                    <p role="status" className="text-sm text-green-600">
                        Animal added successfully.
                    </p>
                )}
            </form>
        </div>
    )
}

export default AddAnimal

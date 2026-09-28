import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { type AddAnimalInput, addAnimalSchema } from '../lib/validation.ts'
import {
    ADOPTION_LOCATIONS,
    ANIMAL_SEXES,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
} from '../lib/constants.ts'
import { apiDelete, ApiError, apiPost, apiPostForm } from '../lib/api.ts'
import FormField, {
    CheckboxField,
    FormError,
    FormFieldset,
    inputClassName,
} from '../components/Elements/FormField.tsx'
import { setServerErrors } from '../lib/formErrors.ts'
import Select from '../components/Elements/Select.tsx'
import Loader from '../components/Elements/Loader.tsx'
import type { UploadImageResponse } from '../lib/types.ts'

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

const AddAnimal = () => {
    const {
        register,
        handleSubmit,
        reset,
        setError,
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

    const { mutate, isPending, isSuccess } = useMutation({
        mutationFn: addAnimal,
        onError: (error) => setServerErrors(error, setError, fields),
        onSuccess: () => reset(),
    })

    return (
        <div className="mx-auto max-w-lg px-4 py-16">
            <h1 className="mb-6 text-2xl font-semibold">Add an animal</h1>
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

                <FormField label="Photo" error={errors.imgSrc?.message}>
                    <input
                        type="file"
                        accept="image/*"
                        aria-invalid={!!errors.imgSrc}
                        className={inputClassName}
                        {...register('imgSrc')}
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
                    <Select aria-invalid={!!errors.type} {...register('type')}>
                        {ANIMAL_TYPES.map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </Select>
                </FormField>

                <FormField label="Sex" error={errors.sex?.message}>
                    <Select aria-invalid={!!errors.sex} {...register('sex')}>
                        {ANIMAL_SEXES.map((sex) => (
                            <option key={sex} value={sex}>
                                {sex}
                            </option>
                        ))}
                    </Select>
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
                        aria-invalid={!!errors.preferableFood}
                        className={inputClassName}
                        {...register('preferableFood')}
                    />
                </FormField>

                <FormFieldset
                    legend="Friendly with (animals)"
                    error={errors.friendlyWithAnimals?.message}
                >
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
                </FormFieldset>

                <FormFieldset
                    legend="Friendly with (groups)"
                    error={errors.friendlyWithGroups?.message}
                >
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
                </FormFieldset>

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

                <CheckboxField
                    label="Neutered / spayed"
                    error={errors.isNeuteredOrSprayed?.message}
                >
                    <input
                        type="checkbox"
                        aria-invalid={!!errors.isNeuteredOrSprayed}
                        {...register('isNeuteredOrSprayed')}
                    />
                </CheckboxField>

                <CheckboxField
                    label="Playful"
                    error={errors.isPlayful?.message}
                >
                    <input
                        type="checkbox"
                        aria-invalid={!!errors.isPlayful}
                        {...register('isPlayful')}
                    />
                </CheckboxField>

                <CheckboxField
                    label="Vaccinated"
                    error={errors.isVaccinated?.message}
                >
                    <input
                        type="checkbox"
                        aria-invalid={!!errors.isVaccinated}
                        {...register('isVaccinated')}
                    />
                </CheckboxField>

                <CheckboxField
                    label="Microchipped"
                    error={errors.isMicrochipped?.message}
                >
                    <input
                        type="checkbox"
                        aria-invalid={!!errors.isMicrochipped}
                        {...register('isMicrochipped')}
                    />
                </CheckboxField>

                <CheckboxField
                    label="House Trained"
                    error={errors.isHouseTrained?.message}
                >
                    <input
                        type="checkbox"
                        aria-invalid={!!errors.isHouseTrained}
                        {...register('isHouseTrained')}
                    />
                </CheckboxField>

                <FormField label="Size (lbs)" error={errors.size?.message}>
                    <input
                        type="number"
                        aria-invalid={!!errors.size}
                        className={inputClassName}
                        {...register('size', { valueAsNumber: true })}
                    />
                </FormField>

                <button
                    type="submit"
                    disabled={isPending}
                    className="rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium disabled:opacity-50"
                >
                    {isPending ? <Loader /> : 'Add animal'}
                </button>
                <FormError errors={errors} />
                {isSuccess && (
                    <p role="status" className="text-sm">
                        Animal added successfully.
                    </p>
                )}
            </form>
        </div>
    )
}

export default AddAnimal

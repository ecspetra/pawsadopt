import type { ChangeEvent, FormEvent } from 'react'
import { useState } from 'react'
import { apiPostForm } from '../lib/api.ts'
import { ANIMAL_TYPES, FRIENDLY_GROUPS } from '../lib/animalOptions.ts'
import { ADOPTION_LOCATIONS } from '@cat-shelter/shared'

function toggleInArray<T>(list: T[], value: T): T[] {
    return list.includes(value)
        ? list.filter((v) => v !== value)
        : [...list, value]
}

const AddAnimal = () => {
    const [name, setName] = useState('')
    const [dateOfBirth, setDateOfBirth] = useState('')
    const [dateOfIntake, setDateOfIntake] = useState('')
    const [type, setType] = useState<(typeof ANIMAL_TYPES)[number]>('Cat')
    const [color, setColor] = useState('')
    const [location, setLocation] = useState<
        (typeof ADOPTION_LOCATIONS)[number]
    >(ADOPTION_LOCATIONS[0])
    const [preferableFood, setPreferableFood] = useState('')
    const [friendlyWithAnimals, setFriendlyWithAnimals] = useState<string[]>([])
    const [friendlyWithGroups, setFriendlyWithGroups] = useState<string[]>([])
    const [description, setDescription] = useState('')
    const [isNeuteredOrSprayed, setIsNeuteredOrSprayed] = useState(false)
    const [isPlayful, setIsPlayful] = useState(false)
    const [image, setImage] = useState<File | null>(null)
    const [status, setStatus] = useState<
        'idle' | 'loading' | 'error' | 'success'
    >('idle')
    const [error, setError] = useState('')

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        setImage(e.target.files?.[0] ?? null)
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setError('')

        try {
            const formData = new FormData()
            formData.append('name', name)
            formData.append(
                'dateOfBirth',
                new Date(dateOfBirth).toISOString(),
            )
            formData.append(
                'dateOfIntake',
                new Date(dateOfIntake).toISOString(),
            )
            formData.append('type', type)
            formData.append('color', color)
            formData.append('location', location)
            formData.append(
                'preferableFood',
                JSON.stringify(
                    preferableFood
                        .split(',')
                        .map((f) => f.trim())
                        .filter(Boolean),
                ),
            )
            formData.append(
                'friendlyWithAnimals',
                JSON.stringify(friendlyWithAnimals),
            )
            formData.append(
                'friendlyWithGroups',
                JSON.stringify(friendlyWithGroups),
            )
            formData.append('description', description)
            formData.append(
                'isNeuteredOrSprayed',
                String(isNeuteredOrSprayed),
            )
            formData.append('isPlayful', String(isPlayful))
            if (image) {
                formData.append('image', image)
            }

            await apiPostForm('/animals', formData)
            setStatus('success')
        } catch (err) {
            setStatus('error')
            setError(
                err instanceof Error ? err.message : 'Something went wrong',
            )
        }
    }

    return (
        <div className="mx-auto max-w-lg px-4 py-16">
            <h1 className="mb-6 text-2xl font-semibold text-neutral-900">
                Add an animal
            </h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />

                <label className="flex flex-col gap-1 text-sm text-neutral-600">
                    Photo
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900"
                    />
                </label>

                <label className="flex flex-col gap-1 text-sm text-neutral-600">
                    Date of birth
                    <input
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        required
                        className="rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900"
                    />
                </label>

                <label className="flex flex-col gap-1 text-sm text-neutral-600">
                    Date of intake
                    <input
                        type="date"
                        value={dateOfIntake}
                        onChange={(e) => setDateOfIntake(e.target.value)}
                        required
                        className="rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900"
                    />
                </label>

                <label className="flex flex-col gap-1 text-sm text-neutral-600">
                    Type
                    <select
                        value={type}
                        onChange={(e) =>
                            setType(
                                e.target.value as (typeof ANIMAL_TYPES)[number],
                            )
                        }
                        className="rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900"
                    >
                        {ANIMAL_TYPES.map((t) => (
                            <option key={t} value={t}>
                                {t}
                            </option>
                        ))}
                    </select>
                </label>

                <input
                    type="text"
                    placeholder="Color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    required
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />

                <label className="flex flex-col gap-1 text-sm text-neutral-600">
                    Location
                    <select
                        value={location}
                        onChange={(e) =>
                            setLocation(
                                e.target.value as (typeof ADOPTION_LOCATIONS)[number],
                            )
                        }
                        className="rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900"
                    >
                        {ADOPTION_LOCATIONS.map((loc) => (
                            <option key={loc} value={loc}>
                                {loc}
                            </option>
                        ))}
                    </select>
                </label>

                <input
                    type="text"
                    placeholder="Preferable food (comma separated)"
                    value={preferableFood}
                    onChange={(e) => setPreferableFood(e.target.value)}
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />

                <fieldset className="flex flex-col gap-2">
                    <legend className="text-sm text-neutral-600">
                        Friendly with (animals)
                    </legend>
                    <div className="flex flex-wrap gap-3">
                        {ANIMAL_TYPES.map((t) => (
                            <label
                                key={t}
                                className="flex items-center gap-1.5 text-sm"
                            >
                                <input
                                    type="checkbox"
                                    checked={friendlyWithAnimals.includes(t)}
                                    onChange={() =>
                                        setFriendlyWithAnimals((prev) =>
                                            toggleInArray(prev, t),
                                        )
                                    }
                                />
                                {t}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="flex flex-col gap-2">
                    <legend className="text-sm text-neutral-600">
                        Friendly with (groups)
                    </legend>
                    <div className="flex flex-wrap gap-3">
                        {FRIENDLY_GROUPS.map((g) => (
                            <label
                                key={g}
                                className="flex items-center gap-1.5 text-sm"
                            >
                                <input
                                    type="checkbox"
                                    checked={friendlyWithGroups.includes(g)}
                                    onChange={() =>
                                        setFriendlyWithGroups((prev) =>
                                            toggleInArray(prev, g),
                                        )
                                    }
                                />
                                {g}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    rows={4}
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />

                <label className="flex items-center gap-1.5 text-sm">
                    <input
                        type="checkbox"
                        checked={isNeuteredOrSprayed}
                        onChange={(e) =>
                            setIsNeuteredOrSprayed(e.target.checked)
                        }
                    />
                    Neutered / spayed
                </label>

                <label className="flex items-center gap-1.5 text-sm">
                    <input
                        type="checkbox"
                        checked={isPlayful}
                        onChange={(e) => setIsPlayful(e.target.checked)}
                    />
                    Playful
                </label>

                <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                >
                    {status === 'loading' ? 'Adding…' : 'Add animal'}
                </button>
                {status === 'error' && (
                    <p className="text-sm text-red-600">{error}</p>
                )}
                {status === 'success' && (
                    <p className="text-sm text-green-600">
                        Animal added successfully.
                    </p>
                )}
            </form>
        </div>
    )
}

export default AddAnimal

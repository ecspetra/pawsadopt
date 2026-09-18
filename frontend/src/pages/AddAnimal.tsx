import type { FormEvent } from 'react'
import { useState } from 'react'
import { apiPost } from '../lib/api.ts'
import { ANIMAL_TYPES, FRIENDLY_GROUPS } from '../lib/animalOptions.ts'

function toggleInArray<T>(list: T[], value: T): T[] {
    return list.includes(value)
        ? list.filter((v) => v !== value)
        : [...list, value]
}

const AddAnimal = () => {
    const [name, setName] = useState('')
    const [dateOfBirth, setDateOfBirth] = useState('')
    const [type, setType] = useState<(typeof ANIMAL_TYPES)[number]>('Cat')
    const [color, setColor] = useState('')
    const [location, setLocation] = useState('')
    const [preferableFood, setPreferableFood] = useState('')
    const [friendlyWithAnimals, setFriendlyWithAnimals] = useState<string[]>([])
    const [friendlyWithGroups, setFriendlyWithGroups] = useState<string[]>([])
    const [description, setDescription] = useState('')
    const [isNeuteredOrSprayed, setIsNeuteredOrSprayed] = useState(false)
    const [isPlayful, setIsPlayful] = useState(false)
    const [status, setStatus] = useState<
        'idle' | 'loading' | 'error' | 'success'
    >('idle')
    const [error, setError] = useState('')

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setError('')

        try {
            await apiPost('/animals', {
                name,
                dateOfBirth: new Date(dateOfBirth).toISOString(),
                type,
                color,
                location,
                preferableFood: preferableFood
                    .split(',')
                    .map((f) => f.trim())
                    .filter(Boolean),
                friendlyWithAnimals,
                friendlyWithGroups,
                description,
                isNeuteredOrSprayed,
                isPlayful,
            })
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

                <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />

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

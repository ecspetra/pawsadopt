import type { FormEvent } from 'react'
import { useState } from 'react'
import { useAuth } from '../lib/AuthContext.tsx'

const Login = () => {
    const { login } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
    const [error, setError] = useState('')

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setError('')

        try {
            await login(email, password)
        } catch (err) {
            setStatus('error')
            setError(
                err instanceof Error ? err.message : 'Something went wrong',
            )
        }
    }

    return (
        <div className="mx-auto max-w-sm px-4 py-16">
            <h1 className="mb-6 text-2xl font-semibold text-neutral-900">
                Log in
            </h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />
                <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                >
                    {status === 'loading' ? 'Logging in…' : 'Log in'}
                </button>
                {status === 'error' && (
                    <p className="text-sm text-red-600">{error}</p>
                )}
            </form>
        </div>
    )
}

export default Login

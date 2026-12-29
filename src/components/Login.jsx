import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

function Login() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleLogin(e) {
        e.preventDefault()

        setError('')
        setLoading(true)

        try {
            const response = await fetch(
                'http://localhost:8080/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email,
                        password,
                    }),
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Invalid email or password')
            }

            localStorage.setItem('token', data.token)

            localStorage.setItem(
                'user',
                JSON.stringify({
                    id: data.id,
                    name: data.name,
                    email: data.email,
                    profilePicture: data.profilePicture,
                    role: data.role,
                })
            )

            navigate('/dashboard')

        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen bg-slate-50">

            {/* Left branding section */}
            <div className="hidden w-1/2 flex-col justify-between bg-indigo-700 p-12 text-white md:flex">

                <h1 className="text-3xl font-bold">
                    TASKFLOW
                </h1>

                <div>
                    <h2 className="mb-5 text-5xl font-bold leading-tight">
                        Organize your work.
                        <br />
                        Own your time.
                    </h2>

                    <p className="max-w-md text-lg text-indigo-100">
                        Manage your tasks, track your progress,
                        and accomplish more every day.
                    </p>
                </div>

                <p className="text-sm text-indigo-200">
                    © 2026 TaskFlow. All rights reserved.
                </p>

            </div>

            {/* Login form */}
            <div className="flex flex-1 items-center justify-center px-6 py-12">

                <div className="w-full max-w-md">

                    <div className="mb-10">
                        <h2 className="text-3xl font-bold text-slate-800">
                            Welcome back
                        </h2>

                        <p className="mt-2 text-slate-500">
                            Sign in to continue to your account.
                        </p>
                    </div>

                    <form onSubmit={handleLogin}>

                        <div className="mb-5">
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Email address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-16 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-indigo-600"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                    </form>

                    <p className="mt-8 text-center text-sm text-slate-500">
                        Don't have an account?{' '}
                        <Link
                            to="/signup"
                            className="font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                            Create an account
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    )
}

export default Login
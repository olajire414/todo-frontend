import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

function Signup() {
    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSignup(e) {
        e.preventDefault()
        setError('')

        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters')
            return
        }

        setLoading(true)

        try {
            const response = await fetch(
                'http://localhost:8080/api/auth/signup',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password,
                    }),
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Signup failed')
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
                        Get organized.
                        <br />
                        Get things done.
                    </h2>

                    <p className="max-w-md text-lg text-indigo-100">
                        Create your account and start managing your
                        tasks with a smarter workflow.
                    </p>
                </div>

                <p className="text-sm text-indigo-200">
                    © 2026 TaskFlow. All rights reserved.
                </p>

            </div>

            {/* Signup form */}
            <div className="flex flex-1 items-center justify-center px-6 py-12">

                <div className="w-full max-w-md">

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-800">
                            Create your account
                        </h2>

                        <p className="mt-2 text-slate-500">
                            Join TaskFlow and start organizing your work.
                        </p>
                    </div>

                    <form onSubmit={handleSignup}>

                        {/* Name */}
                        <div className="mb-4">
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Full name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                required
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Email */}
                        <div className="mb-4">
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

                        {/* Password */}
                        <div className="mb-4">
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="At least 8 characters"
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

                        {/* Confirm password */}
                        <div className="mb-6">
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Confirm password
                            </label>

                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Confirm your password"
                                    required
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-16 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-indigo-600"
                                >
                                    {showConfirmPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        {/* Error message */}
                        {error && (
                            <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>

                    </form>

                    <p className="mt-8 text-center text-sm text-slate-500">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                            Sign in
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    )
}

export default Signup
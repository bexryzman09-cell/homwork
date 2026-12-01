import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePostRegister } from '../hooks/usePostRegister'
import { saveUser } from '../function/auth'

function Register() {
    const navigate = useNavigate()
    const { mutate, isPending, isError, error } = usePostRegister()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    })

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        mutate(formData, {
            onSuccess: (data) => {
                if (!data?.token) return

                saveUser(data)
                navigate('/home')
            },
        })
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl"
            >
                <div className="space-y-2 text-center">
                    <h1 className="text-3xl font-bold text-white">
                        Create Account
                    </h1>

                    <p className="text-sm text-slate-400">
                        Create your account to get started
                    </p>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">
                        Name
                    </label>

                    <input
                        name="name"
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                        required
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">
                        Email
                    </label>

                    <input
                        name="email"
                        type="email"
                        placeholder="example@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">
                        Password
                    </label>

                    <input
                        name="password"
                        type="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="new-password"
                        required
                        minLength={6}
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                    />
                </div>

                {isError && (
                    <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                        {error.response?.data?.message || error.message}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isPending ? 'Creating account...' : 'Register'}
                </button>

                <p className="text-center text-sm text-slate-400">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        className="font-medium text-blue-400 hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </form>
        </div>
    )
}

export default Register

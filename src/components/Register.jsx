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
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        mutate(formData, {
            onSuccess: (data) => {
                if (!data.token) return

                saveUser(data)
                navigate('/home')
            },
        })
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-5 rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl"
            >
                <h1 className="text-center text-3xl font-bold text-white">
                    Create Account
                </h1>

                <input
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
                />

                {isError && (
                    <p className="text-sm text-red-400">
                        {error.response?.data?.message || error.message}
                    </p>
                )}

                <button
                    disabled={isPending}
                    className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                >
                    {isPending ? 'Creating account...' : 'Register'}
                </button>

                <p className="text-center text-sm text-slate-400">
                    Already have an account?{' '}
                    <Link to="/login" className="text-blue-400 hover:underline">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    )
}

export default Register
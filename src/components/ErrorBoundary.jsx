
import React from 'react'

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            hasError: false
        }
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true
        }
    }

    componentDidCatch(error, info) {
        console.error('Error:', error)
        console.error('Error Info:', info)
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#080b12] text-white">
                    <h1 className="text-6xl font-bold text-red-500">
                        500
                    </h1>

                    <p className="text-gray-400 mt-4">
                        Something went wrong!
                    </p>

                    <button
                        onClick={() => window.location.reload()}
                        className="mt-6 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition"
                    >
                        Try Again
                    </button>
                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary

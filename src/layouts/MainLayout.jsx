
import { Outlet } from 'react-router-dom'
import { Suspense } from 'react'

const MainLayout = () => {
    return (
        <>
            <Suspense fallback={<div>Loading...</div>}>
                <main className="flex-1">
                    <Outlet />
                </main>
            </Suspense>
        </>
    )
}

export default MainLayout

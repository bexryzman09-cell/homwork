import React from 'react'
import MainLayout from '../layouts/MainLayout'
import { Route, Routes } from 'react-router-dom'
import { routes } from '.'

const AppRouter = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                {
                    routes.map(item => {
                        return (<Route key={item.id} path={item.path} element={item.element } />)
                    })
                }
            </Route>
        </Routes>
    )
}

export default AppRouter

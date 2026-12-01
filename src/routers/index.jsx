
import HomePages from '../pages/HomePages'
import LoginPages from '../pages/LoginPages'
import RegisterPages from '../pages/RegisterPages'

export const routes = [
    {
        id: 1,
        path: '/home',
        element: <HomePages />,
    },
    {
        id: 2,
        path: '/login',
        element: <LoginPages />,
    },
    {
        id: 3,
        path: '/',
        element: <RegisterPages />,
    },
      
]

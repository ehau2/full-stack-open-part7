import { useNavigate } from 'react-router-dom'

import loginService from '../services/login'
import persistentUser from '../services/persistentUser'

import useUserStore from '../stores/userStore'
import useNotificationStore from '../stores/notificationStore'

const useUserActions = () => {
    const setUser = useUserStore((state) => state.setUser)
    const clearUser = useUserStore((state) => state.clearUser)

    const setNotification = useNotificationStore((state) => state.setNotification)

    const navigate = useNavigate()

    const handleLogin = async (credentials) => {
        try {
            const loggedUser = await loginService.login(credentials)

            persistentUser.saveUser(loggedUser)
            setUser(loggedUser)

            setNotification({
                type: 'success',
                message: `Welcome ${loggedUser.name}`,
            })

            navigate('/')
        } catch (exception) {
            setNotification({
                type: 'error',
                message: 'Invalid username or password',
            })
        }
    }

    const handleLogout = () => {
        persistentUser.removeUser()
        clearUser()
        navigate('/')
    }

    return {
        handleLogin,
        handleLogout,
    }
}

export default useUserActions

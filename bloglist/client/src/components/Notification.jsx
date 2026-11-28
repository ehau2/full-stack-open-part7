import { useEffect } from 'react'
import { Alert, Box } from '@mui/material'
import useNotificationStore from '../stores/notificationStore'

const Notification = () => {
    const notification = useNotificationStore((state) => state.notification)
    const clearNotification = useNotificationStore((state) => state.clearNotification)

    useEffect(() => {
        if (!notification) return

        const timer = setTimeout(() => {
            clearNotification()
        }, 3000)

        return () => clearTimeout(timer)
    }, [notification, clearNotification])

    if (!notification) {
        return null
    }

    return (
        <Box sx={{ mb: 3 }}>
            <Alert severity={notification.type}>{notification.message}</Alert>
        </Box>
    )
}

export default Notification

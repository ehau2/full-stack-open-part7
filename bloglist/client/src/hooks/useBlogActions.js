import { useNavigate } from 'react-router-dom'

import useBlogStore from '../stores/blogStore'
import useUserStore from '../stores/userStore'
import useNotificationStore from '../stores/notificationStore'

const useBlogActions = () => {
    const user = useUserStore((state) => state.user)

    const createBlog = useBlogStore((state) => state.createBlog)
    const updateBlog = useBlogStore((state) => state.updateBlog)
    const deleteBlog = useBlogStore((state) => state.deleteBlog)
    const createComment = useBlogStore((state) => state.createComment)

    const setNotification = useNotificationStore((state) => state.setNotification)

    const navigate = useNavigate()

    const handleLikeBlog = async (blog) => {
        try {
            await updateBlog(blog.id, { ...blog, likes: blog.likes + 1 }, user.token)
        } catch (exception) {
            setNotification({
                type: 'error',
                message: 'Failed to like blog',
            })
        }
    }

    const handleCreateBlog = async (newBlog) => {
        try {
            await createBlog(newBlog, user.token)

            setNotification({
                type: 'success',
                message: 'Blog created successfully',
            })

            navigate('/')
        } catch (exception) {
            setNotification({
                type: 'error',
                message: 'Failed to create blog',
            })
        }
    }

    const handleDeleteBlog = async (blog) => {
        const confirmDelete = window.confirm(`Remove blog "${blog.title}" by ${blog.author}?`)

        if (!confirmDelete) {
            return
        }

        try {
            await deleteBlog(blog.id, user.token)

            setNotification({
                type: 'success',
                message: 'Blog deleted successfully',
            })

            navigate('/')
        } catch (exception) {
            setNotification({
                type: 'error',
                message: 'Failed to delete blog',
            })
        }
    }

    const handleAddComment = async (id, comment) => {
        try {
            await createComment(id, comment)
        } catch (exception) {
            setNotification({
                type: 'error',
                message: exception.response?.data?.error || 'Failed to add comment',
            })

            throw exception
        }
    }

    return {
        handleLikeBlog,
        handleCreateBlog,
        handleDeleteBlog,
        handleAddComment,
    }
}

export default useBlogActions

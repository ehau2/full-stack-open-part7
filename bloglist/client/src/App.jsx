
import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import { Container, Box, Typography, CssBaseline, ThemeProvider, createTheme } from '@mui/material'

import BlogList from './components/BlogList'
import BlogView from './components/BlogView'
import Navigation from './components/Navigation'
import UserList from './components/UserList'
import UserView from './components/UserView'
import LoginForm from './components/LoginForm'
import BlogForm from './components/BlogForm'
import Togglable from './components/Toggleable'
import Notification from './components/Notification'

import ErrorBoundary from './components/ErrorBoundary'
import PageNotFound from './components/PageNotFound'

import useNotificationStore from './stores/notificationStore'
import useBlogStore from './stores/blogStore'
import useUserStore from './stores/userStore'
import useUsersStore from './stores/usersStore'

import useBlogActions from './hooks/useBlogActions'
import useUserActions from './hooks/useUserActions'

import persistentUser from './services/persistentUser'

const theme = createTheme({
    palette: {
        primary: { main: '#263b5a' },
        background: { default: '#f4f6f8' },
    },
    shape: { borderRadius: 8 },
})

const AppContent = () => {
    const user = useUserStore((state) => state.user)
    const setUser = useUserStore((state) => state.setUser)

    const blogs = useBlogStore((state) => state.blogs)
    const initializeBlogs = useBlogStore((state) => state.initializeBlogs)

    const users = useUsersStore((state) => state.users)
    const initializeUsers = useUsersStore((state) => state.initializeUsers)

    const setNotification = useNotificationStore((state) => state.setNotification)

    const { handleLikeBlog, handleCreateBlog, handleDeleteBlog, handleAddComment } = useBlogActions()

    const { handleLogin, handleLogout } = useUserActions()

    // Restore logged-in user
    useEffect(() => {
        const loggedUser = persistentUser.getUser()

        if (loggedUser) {
            setUser(loggedUser)
        }
    }, [setUser])

    // Initialize blogs
    useEffect(() => {
        initializeBlogs().catch((exception) => {
            setNotification({
                type: 'error',
                message: exception.response?.data?.error || 'Failed to fetch blogs',
            })
        })
    }, [initializeBlogs, setNotification])

    // Initialize users
    useEffect(() => {
        initializeUsers().catch((exception) => {
            setNotification({
                type: 'error',
                message: exception.response?.data?.error || 'Failed to fetch users',
            })
        })
    }, [initializeUsers, setNotification])

    return (
        <>
            <Navigation user={user} handleLogout={handleLogout} />

            <Container sx={{ mt: 4, mb: 4 }}>
                <ErrorBoundary>
                    <Notification />

                    <Routes>
                        <Route path="/login" element={<LoginForm handleLogin={handleLogin} />} />

                        <Route
                            path="/"
                            element={
                                <BlogList
                                    blogs={blogs}
                                    user={user}
                                    handleLikeBlog={handleLikeBlog}
                                    handleDeleteBlog={handleDeleteBlog}
                                    handleAddComment={handleAddComment}
                                />
                            }
                        />

                        <Route
                            path="/blogs/:id"
                            element={
                                <BlogView
                                    blogs={blogs}
                                    user={user}
                                    handleLikeBlog={handleLikeBlog}
                                    handleDeleteBlog={handleDeleteBlog}
                                    handleAddComment={handleAddComment}
                                />
                            }
                        />

                        <Route path="/users" element={<UserList users={users} />} />

                        <Route path="/users/:id" element={<UserView users={users} />} />

                        <Route
                            path="/create"
                            element={
                                user ? (
                                    <Box>
                                        <Typography variant="h4" sx={{ mb: 3 }}>
                                            Create a new blog
                                        </Typography>

                                        <Togglable buttonLabel="Create new blog" cancelLabel="Cancel">
                                            <BlogForm handleCreateBlog={handleCreateBlog} />
                                        </Togglable>
                                    </Box>
                                ) : (
                                    <Typography>Please log in to create a blog.</Typography>
                                )
                            }
                        />

                        <Route path="*" element={<PageNotFound />} />
                    </Routes>
                </ErrorBoundary>
            </Container>
        </>
    )
}

const App = () => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Router>
                <AppContent />
            </Router>
        </ThemeProvider>
    )
}

export default App

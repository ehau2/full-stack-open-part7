const getUser = () => {
    const loggedUser = window.localStorage.getItem('loggedBlogappUser')
    return loggedUser ? JSON.parse(loggedUser) : null
}

const saveUser = (user) => {
    window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user))
}

const removeUser = () => {
    window.localStorage.removeItem('loggedBlogappUser')
}

export default {
    getUser,
    saveUser,
    removeUser,
}
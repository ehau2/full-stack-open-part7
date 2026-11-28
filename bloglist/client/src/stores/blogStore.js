import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create((set) => ({
    blogs: [],

    initializeBlogs: async () => {
        const blogs = await blogService.getAll()
        set({ blogs })
    },

    createBlog: async (newBlog, token) => {
        const createdBlog = await blogService.create(newBlog, token)

        set((state) => ({
            blogs: state.blogs.concat(createdBlog),
        }))

        return createdBlog
    },

    updateBlog: async (id, updatedBlog, token) => {
        const response = await blogService.update(id, updatedBlog, token)

        set((state) => ({
            blogs: state.blogs.map((blog) => (blog.id === id ? response : blog)),
        }))

        return response
    },

    deleteBlog: async (id, token) => {
        await blogService.remove(id, token)

        set((state) => ({
            blogs: state.blogs.filter((blog) => blog.id !== id),
        }))
    },

    createComment: async (id, comment) => {
        const response = await blogService.createComment(id, comment)

        set((state) => ({
            blogs: state.blogs.map((blog) =>
                blog.id === id ? { ...blog, comments: response.comments } : blog
            ),
        }))

        return response
    },
}))

export default useBlogStore

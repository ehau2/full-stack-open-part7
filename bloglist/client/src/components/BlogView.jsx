
import { useParams } from 'react-router-dom'

import Blog from './Blog'

const BlogView = ({ blogs, user, handleLikeBlog, handleDeleteBlog, handleAddComment }) => {
    const { id } = useParams()
    const blog = blogs.find((blog) => blog.id === id)

    if (!blog) {
        return <p>Blog not found</p>
    }

    return (
        <Blog
            blog={blog}
            user={user}
            handleLikeBlog={handleLikeBlog}
            handleDeleteBlog={handleDeleteBlog}
            handleAddComment={handleAddComment}
            showDetails
        />
    )
}

export default BlogView

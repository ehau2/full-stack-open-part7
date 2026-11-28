import { Box, Typography } from '@mui/material'

import Blog from './Blog'

const BlogList = ({ blogs, user, handleLikeBlog, handleDeleteBlog, handleAddComment }) => {
    const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Blogs
            </Typography>

            {sortedBlogs.map((blog) => (
                <Blog
                    key={blog.id}
                    blog={blog}
                    handleLikeBlog={handleLikeBlog}
                    handleDeleteBlog={handleDeleteBlog}
                    handleAddComment={handleAddComment}
                    user={user}
                />
            ))}
        </Box>
    )
}

export default BlogList

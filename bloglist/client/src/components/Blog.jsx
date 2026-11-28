
import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'

import {
    Card,
    CardContent,
    CardActions,
    Typography,
    Button,
    Link,
    TextField,
    Divider,
    Box,
} from '@mui/material'

import Toggleable from './Toggleable'

const Blog = ({
    blog,
    handleLikeBlog,
    handleDeleteBlog,
    handleAddComment,
    user,
    showDetails = false,
}) => {
    const [comment, setComment] = useState('')

    const submitComment = async (event) => {
        event.preventDefault()

        const trimmedComment = comment.trim()

        if (!trimmedComment) {
            return
        }

        await handleAddComment(blog.id, trimmedComment)
        setComment('')
    }

    const details = (
        <>
            <Typography sx={{ mt: 2, mb: 1 }}>
                <Link href={blog.url} target="_blank" rel="noopener noreferrer">
                    {blog.url}
                </Link>
            </Typography>

            <Typography sx={{ mb: 1 }}>Likes: {blog.likes}</Typography>

            {user && (
                <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleLikeBlog(blog)}
                    sx={{ mr: 1 }}
                >
                    like
                </Button>
            )}

            {user && blog.user && user.username === blog.user.username && (
                <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => handleDeleteBlog(blog)}
                >
                    delete
                </Button>
            )}

            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Added by {blog.user.name}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 1.5 }}>
                Comments ({blog.comments?.length || 0})
            </Typography>

            {blog.comments && blog.comments.length > 0 ? (
                <Box sx={{ mb: 2 }}>
                    {blog.comments.map((comment, index) => (
                        <Box
                            key={index}
                            sx={{
                                backgroundColor: 'action.hover',
                                borderRadius: 1,
                                px: 2,
                                py: 1,
                                mb: 1,
                            }}
                        >
                            <Typography variant="body2">{comment}</Typography>
                        </Box>
                    ))}
                </Box>
            ) : (
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    No comments yet.
                </Typography>
            )}

            <form onSubmit={submitComment}>
                <TextField
                    fullWidth
                    size="small"
                    label="Write a comment"
                    placeholder="Share your thoughts..."
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                />

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        mt: 1,
                    }}
                >
                    <Button
                        type="submit"
                        variant="contained"
                        size="small"
                        disabled={!comment.trim()}
                    >
                        Add comment
                    </Button>
                </Box>
            </form>
        </>
    )

    return (
        <Card
            className="blog"
            elevation={2}
            sx={{
                mb: 2,
                borderLeft: '4px solid',
                borderColor: 'primary.main',
            }}
        >
            <CardContent>
                <Typography
                    variant="h6"
                    component={RouterLink}
                    to={`/blogs/${blog.id}`}
                    className="blog-title"
                    sx={{ textDecoration: 'none', color: 'inherit' }}
                >
                    {blog.title}
                </Typography>

                <Typography
                    variant="body2"
                    component="span"
                    color="text.secondary"
                    sx={{ ml: 1 }}
                    className="blog-author"
                >
                    by {blog.author}
                </Typography>

                <CardActions sx={{ px: 0, pt: 2 }}>
                    {showDetails ? (
                        details
                    ) : (
                        <Toggleable buttonLabel="view" cancelLabel="hide">
                            {details}
                        </Toggleable>
                    )}
                </CardActions>
            </CardContent>
        </Card>
    )
}

export default Blog

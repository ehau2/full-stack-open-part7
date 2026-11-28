import { Typography, List, ListItem, ListItemText, Paper, Box } from '@mui/material'

const User = ({ user }) => {
    if (!user) {
        return <Typography>User not found</Typography>
    }

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 1 }}>
                {user.name}
            </Typography>

            <Typography variant="h6" sx={{ mb: 2 }}>
                Added blogs
            </Typography>

            <Paper>
                <List>
                    {user.blogs.map((blog) => (
                        <ListItem key={blog.id} divider>
                            <ListItemText primary={blog.title} secondary={blog.author} />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </Box>
    )
}

export default User

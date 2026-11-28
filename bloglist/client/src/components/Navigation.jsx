
import {
    AppBar,
    Toolbar,
    Button,
    Typography,
} from '@mui/material'

import { Link } from 'react-router-dom'

const Navigation = ({ user, handleLogout }) => {
    return (
        <AppBar position="static" elevation={1}>
            <Toolbar>
                <Typography
                    variant="h6"
                    component={Link}
                    to="/"
                    sx={{
                        flexGrow: 1,
                        color: 'inherit',
                        textDecoration: 'none',
                        fontWeight: 700,
                    }}
                >
                    Bloglist
                </Typography>

                <Button color="inherit" component={Link} to="/">
                    blogs
                </Button>

                <Button color="inherit" component={Link} to="/users">
                    users
                </Button>

                {user ? (
                    <>
                        <Button color="inherit" component={Link} to="/create">
                            create blog
                        </Button>

                        <Typography sx={{ mx: 2 }}>
                            {user.name} logged in
                        </Typography>

                        <Button color="inherit" onClick={handleLogout}>
                            logout
                        </Button>
                    </>
                ) : (
                    <Button color="inherit" component={Link} to="/login">
                        login
                    </Button>
                )}
            </Toolbar>
        </AppBar>
    )
}

export default Navigation

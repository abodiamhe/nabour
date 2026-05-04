import React from 'react'
import { AppBar, Toolbar, Typography, IconButton, Button } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import auth from './../auth/auth-helper'

const Menu = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path ? { color: '#ff4081' } : { color: '#ffffff' }
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" color="inherit" sx={{ flexGrow: 1 }}>
          nabour
        </Typography>
        <IconButton aria-label="Home" component={NavLink} to="/" style={isActive('/')}>
          <HomeIcon />
        </IconButton>
        <Button component={NavLink} to="/users" style={isActive('/users')}>
          Users
        </Button>

        {!auth.isAuthenticated() && (
          <>
            <Button component={NavLink} to="/signup" style={isActive('/signup')}>
              Sign up
            </Button>
            <Button component={NavLink} to="/signin" style={isActive('/signin')}>
              Sign In
            </Button>
          </>
        )}

        {auth.isAuthenticated() && (
          <>
            <Button
              component={NavLink}
              to={`/user/${auth.isAuthenticated().user._id}`}
              style={isActive(`/user/${auth.isAuthenticated().user._id}`)}
            >
              My Profile
            </Button>
            <Button
              color="inherit"
              onClick={() => {
                auth.clearJWT(() => navigate('/', { replace: true }))
              }}
            >
              Sign out
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default Menu

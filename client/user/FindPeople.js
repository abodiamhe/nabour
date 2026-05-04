import React, { useEffect, useState } from 'react'

import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemAvatar from '@mui/material/ListItemAvatar'
import ListItemText from '@mui/material/ListItemText'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import ViewIcon from '@mui/icons-material/Visibility' // update if different
import Snackbar from '@mui/material/Snackbar'

import { findPeople, follow } from './api-user'
import auth from '../auth/auth-helper'

export default function FindPeople() {
  const [values, setValues] = useState({
    users: [],
    open: false,
    followMessage: '',
  })

  const jwt = auth.isAuthenticated() || null
  const abortController = new AbortController()
  const signal = abortController.signal

  useEffect(() => {
    findPeople({ userId: jwt?.user?._id }, { t: jwt.token }, signal).then((data) => {
      if (data.error) {
        console.log(data.error)
      } else {
        setValues({ ...values, users: data })
      }
    })

    return function cleanup() {
      abortController.abort()
    }
  }, [])

  //Handler for following a user
  const clickFollow = (user, index) => {
    follow({ userId: jwt?.user?._id }, { t: jwt.token }, user._id).then((data) => {
      if (data.error) {
        console.log(data.error)
      } else {
        let toFollow = values.users
        toFollow.slice(index, 1) //Removing the followed user from display
        setValues({
          ...values,
          users: toFollow,
          open: true,
          followMessage: `Following ${user.name}!`,
        })
      }
    })
  }

  const handleRequestClose = (event, reason) => {
    setValues({ ...values, open: false })
  }

  return (
    <Box>
      <Paper
        elevation={4}
        sx={{
          p: 1,
          m: 0,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            mt: 3,
            mx: 1,
            mb: 2,
            color: (theme) => theme.palette.openTitle || theme.palette.text.primary,
            fontSize: '1em',
          }}
        >
          Who to follow
        </Typography>

        <List>
          {values.users.map((item, i) => (
            <span key={i}>
              <ListItem>
                <ListItemAvatar sx={{ mr: 1 }}>
                  <Avatar src={item.photo.url} />
                </ListItemAvatar>

                <ListItemText primary={item.name} />

                <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
                  <Link to={`/user/${item._id}`}>
                    <IconButton color="secondary" sx={{ verticalAlign: 'middle' }}>
                      <ViewIcon />
                    </IconButton>
                  </Link>
                  <Button
                    aria-label="Follow"
                    variant="contained"
                    color="primary"
                    onClick={() => clickFollow(item, i)}
                  >
                    Follow
                  </Button>
                </Box>
              </ListItem>
            </span>
          ))}
        </List>
      </Paper>
      <Snackbar
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        open={values.open}
        onClose={handleRequestClose}
        autoHideDuration={6000}
        message={
          <Typography
            sx={{
              color: (theme) => theme.palette.protectedTitle ?? theme.palette.text.primary,
            }}
          >
            {values.followMessage}
          </Typography>
        }
      />
    </Box>
  )
}

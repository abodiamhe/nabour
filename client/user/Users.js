import React, { useEffect, useState } from 'react'

import { Link } from 'react-router-dom'
import {
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  IconButton,
  Typography,
} from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import PersonIcon from '@mui/icons-material/Person'

import { list } from './api-user'

export default function Users() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    const abortController = new AbortController() //Web API
    const signal = abortController.signal

    list(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else {
        setUsers(data)
      }
    })

    //Abort the fetch call when the component unmounts
    return function cleanup() {
      abortController.abort()
    }
  }, [])

  return (
    <Paper
      sx={{
        p: 2,
        m: 5,
      }}
      elevation={4}
    >
      <Typography
        variant="h6"
        sx={{
          mt: 4,
          mb: 2,
          color: (theme) => theme.palette.primary.main,
        }}
      >
        All Users
      </Typography>
      <List dense>
        {users.map((item, i) => (
          <ListItem
            key={i}
            button="true"
            component={Link}
            to={`/user/${item._id}`}
            secondaryAction={
              <IconButton edge="end">
                <ArrowForwardIcon />
              </IconButton>
            }
          >
            <ListItemAvatar>
              <Avatar src={item?.photo?.url} />
            </ListItemAvatar>
            <ListItemText primary={item.name} />
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}

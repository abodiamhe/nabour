import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { Navigate, useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemAvatar from '@mui/material/ListItemAvatar'
import ListItemText from '@mui/material/ListItemText'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import EditIcon from '@mui/icons-material/Edit'
import PersonIcon from '@mui/icons-material/Person'
import CircularProgress from '@mui/material/CircularProgress'

import auth from '../auth/auth-helper'
import { read } from './api-user'
import { listByUser } from '../post/api-post.js'
import DeleteUser from './DeleteUser'
import FollowProfileButton from './FollowProfileButton'
import ProfileTabs from './ProfileTabs.js'

export default function Profile() {
  const location = useLocation()
  const [posts, setPosts] = useState([])
  const [values, setValues] = useState({
    user: { following: [], followers: [] },
    redirectToSignin: false,
    following: false,
  })
  const { userId } = useParams() //used to access the params (userId)
  const jwt = auth.isAuthenticated() || null //To retrieve the JWT token

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

    //Load the user profile calling the read API handler
    read({ userId: userId }, { t: jwt.token }, signal).then((data) => {
      if (data && data.error) {
        setValues({ ...values, redirectToSignin: true })
      } else {
        let following = checkFollow(data)
        setValues({ ...values, user: data, following: following })
        loadPosts(data._id) //Pass the user ID to load its posts
      }
    })

    //Abort the fecth signal when the component unmounts
    return function cleanup() {
      abortController.abort()
    }
  }, [userId])

  //Check if the signed-in user exist in the fetched user's followers list
  //Logic (how to know if we following this user): we access this user followers and check if the current login user is in the user followers array
  const checkFollow = (user) => {
    const match = user.followers.some((follower) => {
      return follower._id == jwt?.user?._id
    })

    return match
  }

  // Follow/Unfollow button handler
  const clickFollowButton = (callApi) => {
    try {
      callApi({ userId: jwt?.user?._id }, { t: jwt.token }, values.user._id).then((data) => {
        if (data.error) {
          setValues({ ...values, error: data.error })
        } else {
          setValues({ ...values, user: data, following: !values.following })
        }
      })
    } catch (err) {
      console.log(err)
    }
  }

  //Load the user post when the profile of the user load
  const loadPosts = (user) => {
    //API call to list the post of this user
    listByUser({ userId: user }, { t: jwt.token }).then((data) => {
      if (data.error) {
        console.log(data.error)
      } else {
        setPosts(data)
      }
    })
  }

  //Deleting a post from the user profile
  const removePost = (post) => {
    const updatedPost = [...posts]
    const index = updatedPost.findIndex(post)
    updatedPost.splice(index, 1)
    setPosts(updatedPost)
  }

  //Redirect to signin if user is not authenticated
  if (values.redirectToSignin) {
    return <Navigate to="/signin" state={{ from: location }} replace />
  }

  //Check if the current login user is viewing their own profile
  const isOwner = jwt?.user?._id === values.user._id

  return (
    <Paper
      elevation={4}
      sx={{
        maxWidth: 600,
        margin: 'auto',
        p: 3,
        mt: 5,
      }}
    >
      <Typography variant="h6" sx={{ mt: 3, color: (theme) => theme.palette.primary.main }}>
        Profile
      </Typography>

      <List dense>
        <ListItem
          // Put the action(s) here instead of using ListItemSecondaryAction
          secondaryAction={
            isOwner ? (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {/* prefer using component={Link} to avoid nested anchors */}
                <IconButton
                  component={Link}
                  to={`/user/edit/${values.user._id}`}
                  edge="end"
                  aria-label="edit"
                  color="primary"
                >
                  <EditIcon />
                </IconButton>

                {/* keep your DeleteUser component (should render a button) */}
                <DeleteUser userId={values.user._id} />
              </Box>
            ) : (
              <FollowProfileButton following={values.following} onButtonClick={clickFollowButton} />
            )
          }
        >
          <ListItemAvatar>
            {values?.user?.photo ? (
              <Avatar src={values?.user?.photo?.url} />
            ) : (
              <Avatar>
                <CircularProgress size={24} />
              </Avatar>
            )}
            {/* <Avatar src={values?.user?.photo?.url || `/api/users/defaultphoto`} /> */}
            {/* <Avatar>
              <PersonIcon />
            </Avatar> */}
          </ListItemAvatar>

          <ListItemText primary={values.user.name} secondary={values.user.email} />
        </ListItem>

        <Divider />

        <ListItem>
          <ListItemText
            primary={values.user.about}
            secondary={`Joined: ${new Date(values.user.createdAt).toDateString()}`}
          />
        </ListItem>
      </List>

      <ProfileTabs user={values.user} posts={posts} removePostUpdate={removePost} />
    </Paper>
  )
}

import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'

import { listNewsFeed } from './api-post'
import NewPost from './NewPost'
import PostList from './PostList'
import auth from '../auth/auth-helper'

export default function () {
  const [posts, setPosts] = useState([])

  const jwt = auth.isAuthenticated() || null

  //Populate the posts state from backend
  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

    //Calling the API for calling the backend
    listNewsFeed({ userId: jwt?.user?._id }, { t: jwt.token }, signal).then((data) => {
      if (data.error) {
        console.log(data.error)
      } else {
        setPosts(data)
      }
    })

    return function cleanup() {
      abortController.abort()
    }
  }, [])

  //Adding a new post to the state
  const addPost = (post) => {
    const updatedPosts = [...posts]
    updatedPosts.unshift(post) //Add newly created post to the beginning of the array
    setPosts(updatedPosts)
  }

  //Removing a post from state base on index
  const removePost = (post) => {
    const updatedPosts = [...posts]
    const index = updatedPosts.indexOf(post)
    updatedPosts.slice(index, 1)
    setPosts(updatedPosts)
  }

  return (
    <Card
      sx={{
        p: 2, // instead of classes.card
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 2,
          color: (theme) => theme.palette.openTitle ?? theme.palette.text.primary,
        }}
      >
        Newsfeed
      </Typography>
      <Divider />
      <NewPost addUpdate={addPost} />
      <Divider />
      <PostList posts={posts} removeUpdate={removePost} />
    </Card>
  )
}

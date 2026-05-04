import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import CommentIcon from '@mui/icons-material/Comment'
import DeleteIcon from '@mui/icons-material/Delete'
import Box from '@mui/material/Box'

import auth from '../auth/auth-helper'
import { remove, like, unlike } from './api-post'
import Comments from './Comments'

const jwt = auth.isAuthenticated() || null

export default function Post(props) {
  //Checks whether the current signed-in user is referenced in th post's like array or not
  const checkLike = (likes) => {
    const match = likes.indexOf(jwt?.user?._id) !== -1 //user is found
    return match //true/false
  }

  const [values, setValues] = useState({
    like: checkLike(props.post.likes),
    likes: props.post.likes.length,
    comments: props.post.comments,
  })

  //Handling the like clicks
  const clickLike = () => {
    //Logic: using the state values to check if this user already like this post or not
    let callApi = values.like ? unlike : like //API calls like/unlike

    callApi({ userId: jwt?.user?._id }, { t: jwt.token }, props.post._id).then((data) => {
      if (data.error) {
        console.log(data.error)
      } else {
        setValues({ ...values, like: !values.like, likes: data.likes.length })
      }
    })
  }

  //delete a post of user
  const deletePost = () => {
    //API to delete the post of user from database
    remove({ postId: props.post._id }, { t: jwt.token }).then((data) => {
      if (data.error) {
        console.log(data.error)
      } else {
        //Sending the post to parent component to update the post list
        props.onRemove(props.post)
      }
    })
  }

  //Updating comment when a new comment is added
  const updateComments = (comments) => {
    setValues({ ...values, comments: comments })
  }

  return (
    <Card
      sx={{
        maxWidth: 600,
        mx: 'auto',
        mb: 3,
        backgroundColor: 'rgba(0,0,0,0.06)',
      }}
    >
      <CardHeader
        avatar={<Avatar src={props.post.postedBy.photo.url} />}
        // Only show delete icon if login user is viewing their post
        action={
          props.post.postedBy._id === jwt?.user?._id && (
            <IconButton onClick={deletePost}>
              <DeleteIcon />
            </IconButton>
          )
        }
        // Link to the user profile when click
        title={<Link to={`/user/${props.post.postedBy._id}`}>{props.post.postedBy.name}</Link>}
        subheader={new Date(props.post.createdAt).toDateString()}
        sx={{ pt: 1, pb: 1 }}
      />
      <CardContent sx={{ backgroundColor: 'white', py: 2 }}>
        <Typography component="p" sx={{ m: 2 }}>
          {props.post.text}
        </Typography>
        {/* Conditionally render photo if given post contains a photo */}
        {props.post.photo && (
          <Box
            sx={{
              textAlign: 'center',
              backgroundColor: '#f2f5f4',
              p: 1,
            }}
          >
            <Box
              component="img"
              src={props.post.photo.url}
              alt={`${props.post.postedBy.name}'s post image`}
              sx={{ height: 200 }}
            />
          </Box>
        )}
      </CardContent>
      <CardActions>
        {values.like ? (
          <IconButton onClick={clickLike} aria-label="Like" color="secondary" sx={{ m: 1 }}>
            <FavoriteIcon />
          </IconButton>
        ) : (
          <IconButton onClick={clickLike} aria-label="Unlike" color="secondary" sx={{ m: 1 }}>
            <FavoriteBorderIcon />
          </IconButton>
        )}
        <span>{values.likes}</span>
        <IconButton aria-label="Comment" color="secondary" sx={{ m: 1 }}>
          <CommentIcon />
        </IconButton>{' '}
        <span>{values.comments.length}</span>
      </CardActions>
      <Divider />
      {/* Comment component to display comment */}
      <Comments
        postId={props.post._id}
        comments={values.comments}
        updateComments={updateComments}
      />
    </Card>
  )
}

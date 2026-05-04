import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, CardHeader, Icon, TextField } from '@mui/material'

import { comment, uncomment } from './api-post'
import auth from '../auth/auth-helper'

export default function (props) {
  const [text, setText] = useState('')

  const jwt = auth.isAuthenticated() || null

  // Update state on key stroke
  const handleChange = (event) => {
    setText(event.target.value)
  }

  // Triggered when the Enter key is pressed
  const addComment = (event) => {
    //If Enter key is pressed and the input is field is not empty
    if (event.keyCode == 13 && event.target.value) {
      event.preventDefault()

      //Call to the API
      comment({ userId: jwt?.user?._id }, { t: jwt.token }, props.postId, { text: text }).then(
        (data) => {
          if (data.error) {
            console.log(data.error)
          } else {
            setText('')
            props.updateComments(data.comments) //Update the state of the Post
          }
        }
      )
    }
  }

  // Removing a comment from the post
  const deleteComment = (comment) => (event) => {
    //Call to the API
    uncomment({ userId: jwt?.user?._id }, { t: jwt.token }, props.postId, comment).then((data) => {
      if (data.error) {
        console.log(data.error)
      } else {
        props.updateComments(data.comments) //Update the state of the Post
      }
    })
  }

  const commentBody = (item) => (
    <p
      style={{
        backgroundColor: 'white',
        padding: '8px',
        margin: `2px 16px 2px 2px`,
      }}
    >
      <Link to={`/user/${item.postedBy._id}`}>{item.postedBy.name}</Link>
      <br />
      {item.text}
      <span
        style={{
          display: 'block',
          color: 'gray',
          fontSize: '0.8em',
        }}
      >
        {new Date(item.created).toDateString()} |{' '}
        {/* Show delete if comment was posted by current sign-in user */}
        {jwt?.user?._id === item.postedBy._id && (
          <Icon
            onClick={deleteComment(item)}
            sx={{
              fontSize: '1.6em',
              verticalAlign: 'middle',
              cursor: 'pointer',
            }}
          >
            delete
          </Icon>
        )}
      </span>
    </p>
  )

  return (
    <div>
      {/* Input field */}
      <CardHeader
        avatar={<Avatar src={jwt?.user?.photoUrl} sx={{ width: 25, height: 25 }} />}
        title={
          <TextField
            onKeyDown={addComment}
            multiline
            value={text}
            onChange={handleChange}
            placeholder="Write something ..."
            sx={{ width: '96%' }}
            margin="normal"
          />
        }
        sx={{
          pt: 1,
          pb: 1,
        }}
      />

      {/* Comments list */}
      {props.comments.map((item, i) => (
        <CardHeader
          key={i}
          avatar={<Avatar src={`${item.postedBy.photo.url}`} sx={{ width: 25, height: 25 }} />}
          title={commentBody(item)}
          sx={{
            pt: 1,
            pb: 1,
          }}
        />
      ))}
    </div>
  )
}

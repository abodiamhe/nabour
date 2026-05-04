import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import Icon from '@mui/material/Icon'
import IconButton from '@mui/material/IconButton'
import PhotoCamera from '@mui/icons-material/PhotoCamera'
import Box from '@mui/material/Box'

import { create } from '../post/api-post'
import auth from '../auth/auth-helper'

export default function NewPost({ addUpdate }) {
  const [values, setValues] = useState({
    text: '',
    photo: '',
    error: '',
    user: {},
  })

  const jwt = auth.isAuthenticated() || null

  //Setting the user info (profile photo,name) on form header
  useEffect(() => {
    setValues({ ...values, user: jwt?.user })
  }, [])

  //Handle user input change
  const handleChange = (name) => (event) => {
    const value = name === 'photo' ? event.target.files[0] : event.target.value
    setValues({ ...values, [name]: value })
  }

  // When the post button is click, get user data and send to the API
  const clickPost = () => {
    let postData = new FormData()
    postData.append('text', values.text)
    if (values.photo) {
      postData.append('photo', values.photo)
    }

    //Sending the user data to create API
    create({ userId: jwt?.user?._id }, { t: jwt.token }, postData).then((data) => {
      if (data.error) {
        setValues({ ...values, error: data.error })
      } else {
        setValues({ ...values, text: '', photo: '' }) //Reset the form input
        addUpdate(data) // Send new post data to the parent component (NewsFeed)
      }
    })
  }

  return (
    <Box
      sx={{
        backgroundColor: '#efefef',
        py: 3,
        pt: 3,
        pb: 1,
      }}
    >
      <Card
        sx={{
          maxWidth: 600,
          mx: 'auto',
          mb: 3,
          backgroundColor: 'rgba(65, 150, 136, 0.09)',
          boxShadow: 'none',
        }}
      >
        <CardHeader
          avatar={<Avatar src={values?.user?.photoUrl} />}
          title={values.user.name}
          sx={{ pt: 1, pb: 1 }}
        />
        <CardContent sx={{ backgroundColor: 'white', pt: 0, pb: 0 }}>
          <TextField
            placeholder="Share your thoughts ..."
            multiline
            rows={3}
            value={values.text}
            onChange={handleChange('text')}
            margin="normal"
            sx={{
              ml: 2,
              mr: 2,
              width: '90%',
            }}
          />
          <input
            accept="image/*"
            onChange={handleChange('photo')}
            style={{ display: 'none' }}
            id="icon-button-file"
            type="file"
          />
          <label htmlFor="icon-button-file">
            <IconButton color="secondary" component="span" sx={{ height: 30, mb: 0.5 }}>
              <PhotoCamera />
            </IconButton>
          </label>
          {/* Extract the photo name to be display in the buttom */}
          <Typography component="span" sx={{ verticalAlign: 'super' }}>
            {values.photo ? values.photo.name : ''}
          </Typography>
          {values.error && (
            <Typography component="p" color="error">
              <Icon color="error" sx={{ verticalAlign: 'middle', mr: 0.5 }}>
                error
              </Icon>
              {values.error}
            </Typography>
          )}
        </CardContent>
        <CardActions>
          <Button
            color="primary"
            variant="contained"
            disabled={values.text === ''} // Only display button when the input field is not empty
            onClick={clickPost}
            sx={{ m: 2 }}
          >
            POST
          </Button>
        </CardActions>
      </Card>
    </Box>
  )
}

NewPost.prototypes = {
  addUpdate: PropTypes.func.isRequired,
}

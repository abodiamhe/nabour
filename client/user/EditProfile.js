import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

import { Card, CardActions, CardContent, Button, TextField, Typography } from '@mui/material'
import FileUploadIcon from '@mui/icons-material/FileUpload'
import ErrorIcon from '@mui/icons-material/Error'

import auth from '../auth/auth-helper'

import { read, update } from './api-user'

export default function EditProfile() {
  const navigate = useNavigate()
  const { userId } = useParams()
  const [values, setValues] = useState({
    photo: '',
    about: '',
    email: '',
    name: '',
    password: '',
    error: '',
    open: false,
    redirectToProfile: false,
  })

  const jwt = auth.isAuthenticated()

  //Load the current user profile when the page load
  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

    //Prefill the state with user details
    read({ userId: userId }, { t: jwt.token }, signal).then((data) => {
      if (data.error) {
        setValues({ ...values, error: data.error })
      } else {
        setValues({ ...values, email: data.email, name: data.name, about: data.about })
      }
    })

    return function cleanup() {
      abortController.abort()
    }
  }, [userId])

  // Extracting diff values from input based on inpute type
  const handleChange = (name) => (event) => {
    const value = name === 'photo' ? event.target.files[0] : event.target.value
    setValues({ ...values, [name]: value })
  }

  // 🔹🔹send the user values to update API
  const clickSubmit = () => {
    let userData = new FormData() //Allow us send multipart/form data
    values.name && userData.append('name', values.name)
    values.email && userData.append('email', values.email)
    values.password && userData.append('password', values.password)
    values.about && userData.append('about', values.about)
    values.photo && userData.append('photo', values.photo)

    // Sending the formData to the api
    update({ userId: userId }, { t: jwt.token }, userData).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error })
      } else {
        setValues({ ...values, userId: data._id, redirectToProfile: true })
      }
    })
  }

  //Redirect to current user profile
  if (values.redirectToProfile) {
    return navigate('/user/' + values.userId, { replace: true })
  }

  return (
    <div>
      <Card
        sx={{
          maxWidth: 600,
          m: 'auto',
          textAlign: 'center',
          mt: 5,
          pb: 2,
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            sx={{
              mt: 2,
              color: (theme) => theme.palette.primary.main,
            }}
          >
            Edit Profile
          </Typography>
          <br />
          <input
            accept="image/*"
            type="file"
            onChange={handleChange('photo')}
            style={{ display: 'none' }}
            id="icon-button-file"
          />
          <label htmlFor="icon-button-file">
            <Button variant="contained" color="inherit" component="span">
              Upload <FileUploadIcon />
            </Button>
          </label>
          <span style={{ marginLeft: '10px' }}>{values.photo ? values.photo.name : ''}</span>
          <br />
          <TextField
            id="name"
            label="Name"
            sx={{ mx: 1, width: 300 }}
            value={values.name}
            onChange={handleChange('name')}
            margin="normal"
          />
          <br />
          <TextField
            id="email"
            type="email"
            label="Email"
            sx={{ mx: 1, width: 300 }}
            value={values.email}
            onChange={handleChange('email')}
            margin="normal"
          />
          <br />
          <TextField
            id="multiline-flexible"
            label="About"
            sx={{ mx: 1, width: 300 }}
            rows="2"
            value={values.about}
            onChange={handleChange('about')}
            margin="normal"
          />
          <br />
          <TextField
            id="password"
            type="password"
            label="Password"
            sx={{ mx: 1, width: 300 }}
            value={values.password}
            onChange={handleChange('password')}
            margin="normal"
          />
          <br />
          {values.error && (
            <Typography
              component="p"
              color="error"
              sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}
            >
              <ErrorIcon color="error" sx={{ mr: 1 }} />
              {values.error}
            </Typography>
          )}
        </CardContent>
        <CardActions>
          <Button
            color="primary"
            variant="contained"
            onClick={clickSubmit}
            sx={{ m: 'auto', mb: 2 }}
          >
            Submit
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}

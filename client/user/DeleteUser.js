import React, { useState } from 'react'
import { remove } from './api-user'
import auth from '../auth/auth-helper'
import { useNavigate } from 'react-router'

import PropTypes from 'prop-types'
import {
  IconButton,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'

export default function DeleteUser(props) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [redirect, setRedirect] = useState(false)

  const jwt = auth.isAuthenticated()

  //When user click the delete button open the dialog
  const clickButton = () => {
    setOpen(true)
  }

  //close dialog when user click the cancel button
  const handleRequestClose = () => {
    setOpen(false)
  }

  //When the user confirm the delete action in the dialog
  const deleteAccount = () => {
    remove({ userId: props.userId }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else {
        auth.clearJWT(() => console.log('deleted')) //Clear session storage
        setRedirect(true)
      }
    })
  }

  //Redirect user to home screen
  if (redirect) {
    return navigate('/', { replace: true })
  }

  return (
    <span>
      <IconButton aria-label="delete" onClick={clickButton} color="secondary">
        <DeleteIcon />
      </IconButton>

      <Dialog open={open} onClose={handleRequestClose}>
        <DialogTitle>Delete Account</DialogTitle>
        <DialogContent>
          <DialogContentText>Confirm to delete your account.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleRequestClose} color="primary">
            Cancel
          </Button>
          <Button onClick={deleteAccount} color="secondary" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </span>
  )
}

//Validate the required injection of userId
DeleteUser.prototype = {
  userId: PropTypes.string.isRequired,
}

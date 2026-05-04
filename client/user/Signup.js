import React, { useState } from 'react';

import {
  Card,
  CardActions,
  CardContent,
  Button,
  TextField,
  Typography,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Avatar,
} from '@mui/material';
import ErrorIcon from '@mui/icons-material/Error';
import { Link } from 'react-router-dom';
import { create } from './api-user.js';

export default function Signup() {
  const [values, setValues] = useState({
    name: '',
    password: '',
    email: '',
    open: false,
    error: '',
  });

  //Handle input changes on keystroke
  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  //Handle the submit functions when button is click
  const clickSubmit = () => {
    const user = {
      name: values.name || undefined,
      email: values.email || undefined,
      password: values.password || undefined,
    };

    //Call the create fecth method to sign up the user with the backend
    create(user).then((data) => {
      if (data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ ...values, error: '', open: true });
      }
    });
  };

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
            Sign Up
          </Typography>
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

      {/* Success Dialog */}
      <Dialog open={values.open} onClose={() => {}}>
        <DialogTitle>New Account</DialogTitle>
        <DialogContent>
          <DialogContentText>New account successfully created.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button component={Link} to="/signin" color="primary" variant="contained" autoFocus>
            Sign In
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

import React, { useEffect, useState } from 'react';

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
import { useLocation, useNavigate } from 'react-router-dom';

import { signin } from './api-auth';
import auth from './auth-helper';

export default function Signin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({
    email: '',
    password: '',
    error: '',
    redirectToReferrer: false,
  });

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  const clickSubmit = () => {
    const user = {
      email: values.email || undefined,
      password: values.password || undefined,
    };

    signin(user).then((data) => {
      if (data.error) {
        setValues({ ...values, error: data.error });
      } else {
        //this allow us to save JWT and execute the cb passed
        auth.authenticate(data, () => {
          setValues({ ...values, error: '', redirectToReferrer: true });
        });
      }
    });
  };

  // fallback to home if no "from" (last location that was received)
  const from = location.state?.from?.pathname || '/';

  // ✅ redirect after login inside effect, not during render
  useEffect(() => {
    if (values.redirectToReferrer) {
      navigate(from, { replace: true });
    }
  }, [values.redirectToReferrer, from, navigate]);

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
            Sign In
          </Typography>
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
    </div>
  );
}

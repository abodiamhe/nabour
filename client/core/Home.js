import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Card, CardMedia, CardContent, Typography, Grid } from '@mui/material';

import FindPeople from '../user/FindPeople';
import NewsFeed from '../post/NewsFeed';
import auth from '../auth/auth-helper';
import unicornbikeImg from '../assets/images/unicornbike.jpg';

export default function Home() {
  const location = useLocation();
  const [defaultPage, setDefaultPage] = useState(false);

  useEffect(() => {
    // Re-run whenever route (location) changes
    setDefaultPage(auth.isAuthenticated());
  }, [location]); // dependency = route change

  return (
    <div style={{ flexGrow: 1, margin: 30 }}>
      {!defaultPage && (
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Card
              sx={{
                maxWidth: 600,
                margin: 'auto',
                mt: 5,
                mb: 5,
              }}
            >
              <Typography
                variant="h6"
                sx={(theme) => ({
                  p: `${theme.spacing(3)} ${theme.spacing(2.5)} ${theme.spacing(2)}`,
                  color: theme.palette.text.secondary,
                })}
              >
                Home Page
              </Typography>

              <CardMedia sx={{ minHeight: 400 }} image={unicornbikeImg} title="Unicorn Bicycle" />

              <Typography
                variant="body2"
                component="p"
                color="textSecondary"
                sx={{
                  p: 1.25,
                  textAlign: 'right',
                  backgroundColor: '#ededed',
                  borderBottom: '1px solid #d0d0d0',
                  '& a': {
                    color: '#3f4771',
                  },
                }}
              >
                Photo by{' '}
                <a
                  href="https://unsplash.com/@boudewijn_huysmans"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Boudewijn Huysmans
                </a>{' '}
                on Unsplash
              </Typography>

              <CardContent>
                <Typography variant="body1" component="p">
                  Welcome to the MERN Social home page.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {defaultPage && (
        <Grid container spacing={2}>
          <Grid item xs={12} sm={7}>
            <NewsFeed />
          </Grid>
          <Grid item xs={12} sm={5}>
            <FindPeople />
          </Grid>
        </Grid>
      )}
    </div>
  );
}

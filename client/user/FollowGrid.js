import React from 'react'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import Avatar from '@mui/material/Avatar'
import Typography from '@mui/material/Typography'
import ImageList from '@mui/material/ImageList'
import ImageListItem from '@mui/material/ImageListItem'
import Box from '@mui/material/Box'

export default function FollowGrid({ people }) {
  return (
    <Box
      sx={{
        pt: 2,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        overflow: 'hidden',
        bgcolor: 'background.paper',
      }}
    >
      <ImageList sx={{ width: 500, height: 220 }} cols={4} rowHeight={160}>
        {people.map((person, i) => (
          <ImageListItem key={i} sx={{ height: 120 }}>
            <Link to={`/user/${person._id}`}>
              <Avatar
                src={person.photo.url}
                sx={{
                  width: 60,
                  height: 60,
                  margin: 'auto',
                }}
              />
              <Typography
                sx={{
                  textAlign: 'center',
                  mt: 1,
                }}
              >
                {person.name}
              </Typography>
            </Link>
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  )
}

FollowGrid.propTypes = {
  people: PropTypes.array.isRequired,
}

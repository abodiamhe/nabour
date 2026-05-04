import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import auth from './auth-helper'

const PrivateRoute = ({ children }) => {
  //Storying the location path the user was trying to access
  const location = useLocation()
  console.log('PrivateRoute - auth:', auth.isAuthenticated(), 'location:', location)

  return auth.isAuthenticated() ? (
    children
  ) : (
    <Navigate to="/signin" replace state={{ from: location }} />
  )
}

export default PrivateRoute

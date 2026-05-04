import express from 'express'

import userCtrl from '../controllers/user.controller'
import authCtrl from '../controllers/auth.controller'

import upload from '../middleware/upload'
const profileUpload = upload('profile')

const router = express.Router()

//Route to list all users and create a user
router
  .route('/api/users')
  .get(userCtrl.list) //Listing users
  .post(userCtrl.create) //creating new user

// 🔹🔹 Route to add follow and unfollow a user
router
  .route('/api/users/follow')
  .put(authCtrl.requireSignin, userCtrl.addFollowing, userCtrl.addFollower)
router
  .route('/api/users/unfollow')
  .put(authCtrl.requireSignin, userCtrl.removeFollowing, userCtrl.removeFollower)

//Route to list a single user, update user and delete a user
router
  .route('/api/users/:userId')
  .get(authCtrl.requireSignin, userCtrl.read) //Fetching a user
  .put(
    authCtrl.requireSignin,
    authCtrl.hasAuthorization,
    profileUpload.single('photo'),
    userCtrl.update
  ) //Updating a user
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.remove) //Deleting a user

//Route to find users not followed
router.route('/api/users/findpeople/:userId').get(authCtrl.requireSignin, userCtrl.findPeople)

//parameter middleware that runs automatically whenever a route with that parameter is hit
router.param('userId', userCtrl.userByID)

export default router

import express from 'express'

import authCtrl from '../controllers/auth.controller'
import postCtrl from '../controllers/post.controller'
import userCtrl from '../controllers/user.controller'

import upload from '../middleware/upload'
const postUpload = upload('posts')

const router = express.Router()

//API to create a new post in the database
router
  .route('/api/posts/new/:userId')
  .post(authCtrl.requireSignin, postUpload.single('photo'), postCtrl.create)

//API to retrieve post by users followed by current user
router.route('/api/posts/feed/:userId').get(authCtrl.requireSignin, postCtrl.listNewsFeed)

//API to retrive posts shared by a specific user
router.route('/api/posts/:userId').get(authCtrl.requireSignin, postCtrl.listByUser)

// API to like a post
router.route('/api/posts/like').put(authCtrl.requireSignin, postCtrl.like)

// API to unlike a post
router.route('/api/posts/unlike').put(authCtrl.requireSignin, postCtrl.unlike)

// Api to add comment to database
router.route('/api/posts/comment').put(authCtrl.requireSignin, postCtrl.comment)

// API to remove  a comment from the comment array in database
router.route('/api/posts/uncomment').put(authCtrl.requireSignin, postCtrl.uncomment)

//API to delete a user post
router
  .route('/api/posts/:postId')
  .delete(authCtrl.requireSignin, postCtrl.isPoster, postCtrl.remove)

//Fetch the user details and save to req.profile
router.param('userId', userCtrl.userByID)

//Fetch the post by its ID and save to req.post
router.param('postId', postCtrl.postByID)

export default router

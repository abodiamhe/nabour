import fs from 'fs'

import errorHandler from '../helpers/dbErrorHandler'
import Post from '../models/post.model'

//--------------------
// 🔹 Creating a new post handler
//--------------------
const create = async (req, res, next) => {
  try {
    let post = new Post(req.body)
    post.postedBy = req.profile //passing this user profile

    if (req.file) {
      post.photo = {
        url: req.file.path, // URL from Cloudinary
        public_id: req.file.filename,
      }
    }

    let result = await post.save()
    res.json(result)
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    })
  }
}

//Handler that attach the postID to req.post
const postByID = async (req, res, next, id) => {
  try {
    let post = await Post.findById(id).populate('postedBy', '_id name photo').exec()
    if (!post) {
      return res.status(400).json({
        error: 'Post not found',
      })
    }

    req.post = post //Attach the single post retrieved from the database to the req object
    next()
  } catch (err) {
    return res.status(400).json({
      error: 'Cound not retrieve user post',
    })
  }
}

//--------------------
// 🔹 Query for all post of users followed by the current user
//--------------------
const listNewsFeed = async (req, res) => {
  let following = req.profile.following
  following.push(req.profile._id) //Push the current signin user so its posts can be included

  try {
    //$in means: "give me posts where postedBy is in this list of IDs."
    let posts = await Post.find({ postedBy: { $in: req.profile.following } })
      .populate('comments.postedBy', '_id name photo')
      .populate('postedBy', '_id name photo')
      .sort('-createdAt')
      .exec()

    if (!posts) return res.status(404).json({ error: 'Post not found' })
    console.log(posts)

    res.json(posts)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

//--------------------
// 🔹 Query for all post of a specific user
//--------------------
const listByUser = async (req, res) => {
  try {
    const posts = await Post.find({ postedBy: req.profile._id })
      .populate('comments.postedBy', '_id name photo')
      .populate('postedBy', '_id name photo')
      .sort('-createdAt')
      .exec()

    if (!posts) {
      return res.status(404).json({ error: 'Post not found' })
    }

    res.json(posts)
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    })
  }
}

//--------------------
// 🔹 Like handler that takes check for postId and push userId that likes the post
//--------------------
const like = async (req, res) => {
  const { postId, userId } = req.body

  if (!postId || !userId) {
    res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    const result = await Post.findByIdAndUpdate(
      postId,
      { $addToSet: { likes: userId } },
      { new: true }
    )

    if (!result) {
      return res.status(404).json({ error: 'Post not found' })
    }
    res.json(result)
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    })
  }
}

// Unlike handler that takes  check for postId and remove userId that unlikes the post
const unlike = async (req, res) => {
  const { postId, userId } = req.body

  if (!postId || !userId) {
    res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    let result = await Post.findByIdAndUpdate(postId, { $pull: { likes: userId } }, { new: true })

    if (!result) return res.status(404).json({ error: 'Post not found' })

    res.json(result)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

// Handler to adding a comment to database
const comment = async (req, res) => {
  const { comment: commentData, postId, userId } = req.body

  if (!commentData || !postId || !userId) {
    res.status(400).json({ error: 'Missing required fields' })
  }
  const newComment = { ...commentData, postedBy: userId }

  try {
    const result = await Post.findByIdAndUpdate(
      postId,
      { $push: { comments: newComment } }, //More than 1 user can add comment
      { new: true }
    )
      .populate('comments.postedBy', '_id name photo') //Allow us to get info about the commenter
      .populate('postedBy', '_id name photo')

    if (!result) return res.status(404).json({ error: 'Post not found' })

    res.json(result)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

//Handler to uncomment a comment from bcakend
const uncomment = async (req, res) => {
  const { comment: commentData, postId } = req.body

  if (!commentData || !postId) {
    res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    let result = await Post.findByIdAndUpdate(
      postId,
      {
        $pull: { comments: { _id: commentData._id } },
      },
      { new: true }
    )
      .populate('comments.postedBy', '_id name photo')
      .populate('postedBy', '_id name photo')

    if (!result) return res.status(404).json({ error: 'Post not found' })
    res.json(result)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

// Check if the sigin user is the original creator of the post
const isPoster = (req, res, next) => {
  let isPoster = req.post && req.auth && req.post.postedBy._id == req.auth._id
  if (!isPoster) {
    return res.status(403).json({
      error: 'User is not authorized',
    })
  }
  next()
}

// Deleting a post
const remove = async (req, res) => {
  const post = req.post
  try {
    const deletedPost = await post.deleteOne()
    res.json(deletedPost)
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    })
  }
}

export default {
  create,
  postByID,
  listNewsFeed,
  listByUser,
  like,
  unlike,
  comment,
  uncomment,
  isPoster,
  remove,
}

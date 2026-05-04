import fs from 'fs'
import jwt from 'jsonwebtoken'

import User from '../models/user.model'
import config from '../../config/config'
import errorHandler from '../helpers/dbErrorHandler'

//--------------------
// 🔹 Creating a new user
//--------------------
const create = async (req, res) => {
  const user = new User(req.body)

  try {
    await user.save()

    return res.status(200).json({ message: 'Successfully signed up' })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

//--------------------
// 🔹 List all users
//--------------------
const list = async (req, res) => {
  try {
    if (req.cookies?.t) {
      const token = req.cookies.t
      const decoded = jwt.verify(token, config.jwtSecret)
      // const users = await User.find().select('name email updated created')
      const users = await User.find(
        { _id: { $ne: decoded._id } },
        { name: 1, email: 1, updated: 1, created: 1, photo: 1 }
      )

      res.json(users)
    } else {
      const users = await User.find({}, { name: 1, email: 1, updated: 1, created: 1, photo: 1 })

      res.json(users)
    }
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

//--------------------
// 🔹 Loading a user by ID to read, update, or delete
//--------------------
const userByID = async (req, res, next, id) => {
  try {
    let user = await User.findById(id)
      .populate('following', '_id name photo')
      .populate('followers', '_id name photo')
      .exec()

    if (!user) return res.status(400).json({ error: 'User not found' })
    req.profile = user //save the userId profile to req.profile
    next()
  } catch (err) {
    return res.status(400).json({ error: 'Could not retrieve user' })
  }
}

//--------------------
// 🔹 Fetch a user data
//--------------------
const read = (req, res) => {
  req.profile.hashed_password = undefined //Prevent password being forwarded
  return res.json(req.profile)
}

//--------------------
// 🔹 Update a user data
//--------------------
const update = async (req, res, next) => {
  let user = req.profile
  const allowedUpdates = ['name', 'email', 'about'] //Pick only allowed fields to be change

  // merge only allowed fields (unwrap arrays)
  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) {
      user[field] = req.body[field]
    }
  })

  user.updated = Date.now()

  //we check if the frontend uploaded a photo
  if (req.file) {
    user.photo = {
      url: req.file.path,
      public_id: req.file.filename,
    }
  }

  try {
    await user.save()
    user.hashed_password = undefined
    res.json(user)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

//--------------------
// 🔹 Delete a user
//--------------------
const remove = async (req, res, next) => {
  try {
    let user = req.profile
    let deletedUser = await user.deleteOne() //Delete current user

    if (!deletedUser) return res.status(404).json({ error: 'Deletion unsuccessful' })
    deletedUser.hashed_password = undefined
    res.json(deletedUser)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

///--------------------
// 🔹 Add Following to the current user array in database
//--------------------
const addFollowing = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.body.userId, { $addToSet: { following: req.body.followId } })

    next() //To move to executing the addFollower function
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    })
  }
}

///--------------------
// 🔹 Add Follower to the user-being-followed array in database
//--------------------
const addFollower = async (req, res) => {
  try {
    let result = await User.findByIdAndUpdate(
      req.body.followId, // 1️⃣ find the user being followed
      { $addToSet: { followers: req.body.userId } }, // 2️⃣ add the follower
      { new: true } // 3️⃣ return the updated document
    )
      .populate('following', '_id name photo')
      .populate('followers', '_id name photo')

    if (!result) {
      return res.status(404).json({ error: 'Follower not added' })
    }

    result.hashed_password = undefined
    res.json(result)
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    })
  }
}

///--------------------
// 🔹 Unfollowing a user by the current user array in database
//--------------------
const removeFollowing = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.body.userId, { $pull: { following: req.body.unfollowId } })

    next()
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    })
  }
}

///--------------------
// 🔹 Removing a follower from a user-being-followed array in database
//--------------------
const removeFollower = async (req, res) => {
  try {
    const result = await User.findByIdAndUpdate(
      req.body.unfollowId,
      {
        $pull: { followers: req.body.userId },
      },
      { new: true }
    )
      .populate('following', '_id name photo')
      .populate('followers', '_id name photo')

    if (!result) {
      return res.status(404).json({ error: 'Follower no removed' })
    }

    result.hashed_password = undefined
    res.json(result)
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    })
  }
}

///--------------------
// 🔹 Find users that are not current in the current user's following
//--------------------
const findPeople = async (req, res) => {
  let following = req.profile.following
  following.push(req.profile._id) // Add current user to array to avoid suggesting themselves
  try {
    //  $nin = “not in this array”.
    // This query finds all users whose _id is not in following.
    let users = await User.find({ _id: { $nin: following } }).select('name photo')

    if (!users) return res.status(404).json({ error: 'Users not found' })

    res.json(users)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

export default {
  create,
  read,
  list,
  userByID,
  remove,
  update,
  addFollowing,
  addFollower,
  removeFollowing,
  removeFollower,
  findPeople,
}

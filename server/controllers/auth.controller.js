import jwt from 'jsonwebtoken'

import config from '../../config/config'
import User from '../models/user.model'

//--------------------
// 🔹 Signin a user
//--------------------
const signin = async (req, res) => {
  try {
    // include the hashed password
    let user = await User.findOne({ email: req.body.email }).select('+hashed_password')
    if (!user) return res.status(401).json({ error: 'User not found' })

    //Verify user password with the authentication method in UserSchema
    const isMatch = await user.authenticate(req.body.password)
    if (!isMatch) {
      return res.status(401).send({ error: "Email and password don't match." })
    }

    const token = jwt.sign({ _id: user._id }, config.jwtSecret)

    res.cookie('t', token, {
      expire: new Date() + 9999,
    })

    return res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        photoUrl: user.photo.url,
      },
    })
  } catch (err) {
    console.log(err)
    return res.status(401).json({ error: 'Could not sign in' })
  }
}

//--------------------
// 🔹 Signout a user
//--------------------
const signout = async (req, res) => {
  res.clearCookie('t')
  return res.status(200).json({ message: 'Signed out' })
}

//--------------------
// 🔹 Check user for authentication
//--------------------
const requireSignin = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' })
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, config.jwtSecret)
    req.auth = decoded
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}

//--------------------
// 🔹 Authorizing signed in users
//--------------------
const hasAuthorization = (req, res, next) => {
  const authorized = req.profile && req.auth && req.profile._id == req.auth._id

  if (!authorized) {
    return res.status(403).json({ error: 'User is not authorized' })
  }

  next()
}

export default { signin, signout, requireSignin, hasAuthorization }

import mongoose from 'mongoose'
import bcrypt from 'bcrypt'

const saltRounds = 10

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true, //removes whitespace from the beginning and end of the string before saving
      required: 'Name is required',
    },
    email: {
      type: String,
      trim: true,
      unique: true,
      match: [/.+\@.+\..+/, 'Please fill a valid email address'],
      required: 'Email is required',
    },
    about: {
      type: String,
      trim: true,
    },
    photo: {
      url: {
        type: String,
        default: process.env.DEFAULT_AVATAR,
      },
      public_id: {
        type: String,
        default: '',
      },
    },
    following: [{ type: mongoose.Schema.ObjectId, ref: 'User' }],
    followers: [{ type: mongoose.Schema.ObjectId, ref: 'User' }],
    hashed_password: {
      type: String,
      // required: 'Password is required',
      select: false, // prevent accidental exposure
    },
    updated: Date,
  },
  { timestamps: true }
)

//allow you define fields that don’t get stored in MongoDB, but behave like real properties inside your model
UserSchema.virtual('password')
  .set(function (password) {
    this._password = password
  })
  .get(function () {
    return this._password
  })

// 🔹 Validator for password
//prettier-ignore
UserSchema.pre('validate', function (next) {
    if (this._password && this._password.length < 6) {
      this.invalidate('password', 'Password must be at least 6 characters');
    }
    //this.isNew → true if this document is new (e.g., on new User() before save).
    if (this.isNew && !this._password) {
      this.invalidate('password', 'Password is required');
    }

    next();
}, null);

// 🔹 Pre-save hook handles hashing async
UserSchema.pre('save', async function (next) {
  if (this._password) {
    try {
      this.hashed_password = await bcrypt.hash(this._password, saltRounds)
      // this._password = undefined;
    } catch (err) {
      return next(err)
    }
  }

  next()
})

UserSchema.methods = {
  // 🔹 Instance method to compare passwords
  async authenticate(plainText) {
    console.log('Comparing:', plainText, 'with hash:', this.hashed_password)
    if (!plainText || !this.hashed_password) {
      return false
    }
    try {
      return await bcrypt.compare(plainText, this.hashed_password)
    } catch (err) {
      return false
    }
  },
}

export default mongoose.model('User', UserSchema)

//--------------------
//--------------------
// The regex /.+\@.+\..+/ means:
// .+ → at least one character before @
// @ → must contain @
// .+ → at least one character after @
// \. → must contain a dot .
// .+ → something after the dot

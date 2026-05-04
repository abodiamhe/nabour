import mongoose from 'mongoose'

const PostSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      require: 'Text is rquired',
    },
    photo: {
      url: { type: String },
      public_id: { type: String },
    },
    postedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
    },

    likes: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
      },
    ],
    comments: [
      {
        text: String,
        postedBy: {
          type: mongoose.Schema.ObjectId,
          ref: 'User',
        },
        created: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
)

export default mongoose.model('Post', PostSchema)

import '../config/env.js'
import mongoose from 'mongoose'
import config from '../config/config.js'
import app from './express.js'
// Connect to MongoDB

const connectDB = async () => {
  try {
    await mongoose.connect(`${config.mongoUri}`)

    console.log('Connected to MongoDB', process.env.MONGO_URI)
    // Start the Express server *only after DB connects successfully*
    app.listen(config.port, (err) => {
      if (err) {
        console.log(err)
      }
      console.info(`Server started on port ${config.port}`)
    })
  } catch (err) {
    console.error('Could not connect to MongoDB:', err.message)
  }
}

connectDB()

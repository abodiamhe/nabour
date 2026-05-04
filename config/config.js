const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'access_secret_key',
  cloudinary: process.env.CLOUDINARY_URL,
  default_avatar: process.env.DEFAULT_AVATAR,
  mongoUri:
    process.env.MONGO_URI ||
    process.env.MONGO_HOST ||
    'mongodb://' +
      (process.env.IP || 'localhost') +
      ':' +
      (process.env.MONGO_PORT || '27017') +
      '/mernproject',
}

export default config

// https://giftwebsite.274c7djvyg8e.us-south.codeengine.appdomain.cloud
// https://akhigbesadiq-3060.theiaopenshiftnext-0-labs-prod-theiaopenshift-4-tor01.proxy.cognitiveclass.ai

import express from 'express'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import path from 'path'

//server-side rendering
import React from 'react'
import ReactDOMServer from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'

import MainRouter from '../client/MainRouter'

/////////////////////////

import devBundle from './devBundle'
import userRoutes from './routes/user.routes'
import authRoutes from './routes/auth.routes'
import postRoutes from './routes/post.routes'
import Template from '../template'

const CURRENT_WORKING_DIR = process.cwd()

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser()) //Parses cookies attached to the client request and makes them available in req.cookies
app.use(compress()) //Automatically compresses HTTP responses
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https://res.cloudinary.com'],
    },
  })
) //Secures your app by setting various HTTP headers
app.use(cors()) // enable CORS - Cross Origin Resource Sharing

//Allow express to look for the requested static resource in the 'dist' folder for rquest starting with 'dist'
app.use('/dist', express.static(path.join(CURRENT_WORKING_DIR, 'dist')))

// devBundle.compile(app) // Only for development

app.use('/', userRoutes)
app.use('/', authRoutes)
app.use('/', postRoutes)

app.get('*', (req, res) => {
  const appMarkup = (
    <StaticRouter location={req.url}>
      <MainRouter />
    </StaticRouter>
  )

  // Render React -> HTML
  const markup = ReactDOMServer.renderToString(appMarkup)

  res.status(200).send(
    Template({
      markup,
    })
  )
})
// Catch unauthorised errors
app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    res.status(401).json({ error: err.name + ': ' + err.message })
  } else if (err) {
    res.status(400).json({ error: err.name + ': ' + err.message })
    console.log(err)
  }
})

export default app

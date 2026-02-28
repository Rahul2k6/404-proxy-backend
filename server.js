const express = require('express')
const { createProxyMiddleware } = require('http-proxy-middleware')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())

app.use(
  '/',
  createProxyMiddleware({
    target: process.env.SUPABASE_URL,
    changeOrigin: true,
    ws: true,
    secure: true,
    logLevel: 'debug'
  })
)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Proxy running on port ${PORT}`)
})
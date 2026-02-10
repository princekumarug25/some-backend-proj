const express = require('express')
const helmet = require('helmet')
const cors = require('cors')
const rateLimitter = require('express-rate-limit')
const errorHandler = require('./middlewares/errorHandlers')

const app = express();

app.use(helmet())
app.use(cors())

const limiter = rateLimitter({
    windowMs:15 * 60 * 1000,
    max:100,
    message:'Too many requests'
})

app.use('/api',limiter)

app.use(express.json())

app.get('/',(req,res)=>{
    res.status(200).json({
        success: true,
        message: 'Healthcare API is running',
        version: '1.0.0',
        timestamp: new Date().toISOString()
    })
})

app.get('/api/health',(req,res)=>{
    res.status(200).json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
})

app.use((req,res)=>{
    res.status(404).json({
         success: false,
        message: `Route ${req.originalUrl} not found`
    })
})

app.use(errorHandler)

module.exports = app;
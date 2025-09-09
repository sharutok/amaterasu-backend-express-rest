const express = require('express')
const morgan = require('morgan')
const routerProduct = require('./Router/RProduct')
const app = express()

app.use(morgan('dev'))
app.use(express.json())
app.use('/app/v1', routerProduct)

module.exports =app
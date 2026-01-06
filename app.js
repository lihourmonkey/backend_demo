const express = require("express");
const cors = require("cors")
const productRouter = require('./routes/product.route')

const app = express()

app.use(cors());
app.use(express.json())
app.use('/api/product', productRouter)


module.exports = app
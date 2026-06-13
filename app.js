require('dotenv').config({path: './config.env'})
const cors = require('cors')
const express = require('express')
const productRouter = require('./routes/productRoute')
const userRouter = require('./routes/userRoute')
const authRouter = require('./routes/authRoute')
const golbalError = require('./middlewares/golbalError')

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: 'http://localhost:4200' }));

app.use("/products",productRouter)
app.use('/auth',authRouter)
app.use("/users",userRouter)




app.use((req, res)=>{
    res.status(404).send("<h1>  not found</h1>")
})
app.use(golbalError)

module.exports = app
const app = require('./app')
const mongoose = require('mongoose')
const dotenv = require('dotenv').config({path: './config.env'})

const DB = process.env.DATABASE_LOCAL
const connectDB = async () =>{
    try {
        const connection = await mongoose.connect(DB)
        console.log(`data base connected successfully at`)
    } catch (error) {
        console.log(error)
    }
}

connectDB()

const port = process.env.PORT || 3000
app.listen(port, () =>{
    console.log(`server opened in port ${port}`)
})


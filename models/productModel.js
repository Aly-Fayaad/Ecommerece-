const mongoose = require('mongoose')


const productSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"name is required"],
        unique:true,
        minlength:[3,"at least 3 chars"],
        maxlength:[30,"max length is 30"]
    },
    description:{
        type:String,
        required:[true,"description is required"]
    },
    price:{
        type:Number,
        min:[1,"the price is must be begger than one "]
    },
    category:{
        enum:["clothes","sports","electronics"]
    },
    image:{
        type:String,
    },
    isDeleted:{
        type:Boolean,
        default:false,
        select:false
    },quantity:{
        type:Number,
        default:0
    }
},{
    versionkey:false,
    timestamps:true
})


const Product = mongoose.model("Product",productSchema)

module.exports = Product
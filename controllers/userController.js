const User = require(`../models/userModel`)
const catchAsync = require('../utils/catchAsync')
const AppError = require('../utils/appError')
const APIFeatures = require('../utils/ApiFeatures')

exports.getAllUsers  = catchAsync( async(req, res) =>{
    const features = new APIFeatures(User.find({ isDeleted: false }), req.query)
      .filter()
      .search()
      .sort()
      .paginate()
      .limitFields();
    const users = await features.query;
    res.status(200).json({
        status:"success",
        count:users.length,
        data:Users
    })
})

exports.createUser = catchAsync(async(req,res) =>{
    const newUser = await User.create(req.body)
    res.status(201).json({
        status:"success",
        data:newUser
    })
})

exports.getUser = catchAsync(async(req,res,next) =>{
    const User = await User.findOne({_id:req.params.id,isDeleted:false})
    if (!User) {
       throw new AppError(`No User found with ID ${req.params.id}`, 404);
    }
    res.status(200).json({
        status:'success',
        data:User
    })
})


exports.updateUser = catchAsync(async(req, res) => {
    const user = await User.findOneAndUpdate({_id:req.params.id,isDeleted:false},{...req.body,created_at: new Date()}, {
    new: true,
    runValidators: true,
  })
  if(!user){
        res.status(404).json({
        status:"failed",
        message:`invalid id ${req.params.id}` 
    }) 
  }
      res.status(203).json({
        status:'success',
        data:user
    })

})

exports.deleteUser = catchAsync( async(req,res) =>{
        await User.findOneAndDelete({_id:req.params.id, isDeleted:false});
        res.status(204).json({})
  
})




exports.getStats = catchAsync(async(req, res) =>{
    const stats = await User.aggregate([
        {$sort:
            {price:-1}
        },
        {$group:{
            _id:"$category",
            count:{$sum:1},
            vgPrice:{ $avg:'$price'},
            minPrice:{ $min:'$price'},
            maxPrice:{ $max:'$price'},
            TopUser:{$first:"$$ROOT"}
        }}
    ])
    res.status(200).json({
        status:'success',
        stats
    })
})

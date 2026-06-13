const productSchema = require('../validations/addproduct');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

module.exports = catchAsync(async (req, res, next) => {
  try {
    const test = await productSchema.validate(req.body, { abortEarly: false });
    
    if(test)next();
    
  } catch (error) {
    const messages = error.inner.map(err => err.message).join(', ');
    next(error);
  }
});

// module.exports = (productSchema) => catchAsync(async(req, res, next) =>{
//       try {
//     const test = await productSchema.validate(req.body, { abortEarly: false });
    
//     if(test)next();
    
//   } catch (error) {
//     const messages = error.inner.map(err => err.message).join(', ');
//     next(error);
//   }
// })
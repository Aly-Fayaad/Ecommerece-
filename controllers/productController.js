const Product = require(`../models/productModel`);
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const APIFeatures = require("../utils/ApiFeatures");

exports.getAllProducts = catchAsync(async (req, res) => {
  const features = new APIFeatures(
    Product.find({ isDeleted: false }),
    req.query,
  )
    .filter()
    .search()
    .sort()
    .paginate()
    .limitFields();
  const products = await features.query;
  res.status(200).json({
    status: "success",
    count: products.length,
    data: products,
  });
});

exports.createProduct = catchAsync(async (req, res) => {
  const newproduct = await Product.create(req.body);
  res.status(201).json({
    status: "success",
    data: newproduct,
  });
});

exports.getProduct = catchAsync(async (req, res, next) => {
  const product = await Product.findOne({
    _id: req.params.id,
    isDeleted: false,
  });
  if (!product) {
    return next(new AppError(`No product found with ID ${req.params.id}`, 404));
  }
  res.status(200).json({
    status: "success",
    data: product,
  });
});

exports.updateProduct = catchAsync(async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, isDeleted: false },
    { ...req.body, created_at: new Date() },
    {
      new: true,
      runValidators: true,
    },
  );
  if (!product) {
    res.status(404).json({
      status: "failed",
      message: `invalid id ${req.params.id}`,
    });
  }
  res.status(203).json({
    status: "success",
    data: product,
  });
});

exports.deleteProduct = catchAsync(async (req, res) => {
  await Product.findOneAndDelete({ _id: req.params.id, isDeleted: false });
  res.status(204).json({});
});

exports.getStats = catchAsync(async (req, res) => {
  const stats = await Product.aggregate([
    { $sort: { price: -1 } },
    {
      $group: {
        _id: "$category",
        count: { $sum: 1 },
        vgPrice: { $avg: "$price" },
        minPrice: { $min: "$price" },
        maxPrice: { $max: "$price" },
        TopProduct: { $first: "$$ROOT" },
      },
    },
  ]);
  res.status(200).json({
    status: "success",
    stats,
  });
});

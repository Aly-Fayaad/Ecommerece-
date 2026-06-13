const router = require("express").Router()
const productController = require('../controllers/productController')
const validateProduct = require("../middlewares/validateProduct")


router.route("/").get(productController.getAllProducts).post(validateProduct,productController.createProduct)

router.get("/stats",productController.getStats)

router.route("/:id").get(productController.getProduct).patch(productController.updateProduct).delete(productController.deleteProduct)
module.exports = router



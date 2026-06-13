const router = require('express').Router()
const authController = require('../controllers/authController')

router.route("/signup").post(authController.signup)
router.route("/login").post(authController.login)
router.route("/confirm-email").post(authController.confirmEmail)
router.route("/forget-password").post(authController.forgotPassword)
router.route("/reset-password/:token").patch(authController.resetPassword)

module.exports = router
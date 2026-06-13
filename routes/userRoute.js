const router = require("express").Router()
const userController = require('../controllers/userController')


router.route("/").get(userController.getAllUsers).post(userController.createUser)

router.get("/stats",userController.getStats)

router.route("/:id").get(userController.getUser).patch(userController.updateUser).delete(userController.deleteUser)
module.exports = router



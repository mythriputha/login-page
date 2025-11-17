const express = require("express");
const router = express.Router();
const controller = require("../controllers/userinfoController");
console.log("userinfoRoutes loaded");
router.post("/", controller.createUserInfo);
router.get("/", controller.getAllUserInfo);
router.patch("/:id", controller.updateUserField);
module.exports = router;

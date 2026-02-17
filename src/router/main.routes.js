
const { Router } = require("express");
const postController = require("../controller/post.controller");
const postRouter = require("./post.routes");
const mainRouter =Router()
mainRouter.use("/posts", postRouter)
module.exports = mainRouter

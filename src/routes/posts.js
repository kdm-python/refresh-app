const postController = require("../controllers/postController");

const express = require("express");
const router = express.Router();

router.get("/", postController.getAllPosts);

router.get("/:id", postController.getPostById);

router.get("/user/:id", postController.getPostsByAuthor);

router.post("/", postController.createPost);

router.put("/:id", postController.updatePost);

router.delete("/:id", postController.deletePost);

module.exports = router;

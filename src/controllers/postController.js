const postsService = require("../services/postsService");
const usersService = require("../services/usersService");

const getAllPosts = (req, res) => {
  const posts = postsService.getAllPosts();

  res.json(posts);
};

const getPostById = (req, res, next) => {
  try {
    const postId = parseInt(req.params.id, 10);
    const post = postsService.getPostById(postId);

    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ error: "Post not found" });
    }
  } catch (err) {
    next(err);
  }
};

const getPostsByAuthor = (req, res, next) => {
  try {
    const authorId = parseInt(req.params.id, 10);
    
    if (!authorId) {
      res.status(400).json({ error: "No author ID provided" });
    }

    if (!usersService.getUserById(authorId)) {
      return res.status(404).json({ error: "Author ID does not exist" });
    }

    const posts = postsService.getPostsByAuthor(authorId);

    if (posts) {
      res.json(posts);
    } else {
      res.status(404).json({ error: "This user has no posts" });
    }
  } catch (err) {
    next(err);
  }
}

const createPost = (req, res) => {
  const { title, content, authorId } = req.body;

  if (!title || !content || !authorId) {
    return res.status(400).json({
      error: "Title, content and author ID are required",
    });
  }

  if (!usersService.getUserById(authorId)) {
    return res.status(400).json({
      error: "Author ID does not exist",
    });
  }

  const post = postsService.createPost({
    title,
    content,
    authorId,
  });

  console.log("Post created:");
  console.log(`Title: ${title}`);
  console.log(`Content: ${content}`);
  console.log(`Author ID: ${authorId}`);

  res.status(201).json(post);
};

const updatePost = (req, res) => {
  const id = parseInt(req.params.id, 10);

  const updated = postsService.updatePost(id, req.body);

  if (updated) {
    res.json({
      message: "Post updated",
    });
  } else {
    res.status(404).json({
      error: "Post not found",
    });
  }
};

const deletePost = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const deleted = postsService.deletePost(id);

  if (deleted) {
    res.json({
      message: "Post deleted",
    });
  } else {
    res.status(404).json({
      error: "Post not found",
    });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  getPostsByAuthor,
  createPost,
  updatePost,
  deletePost,
};

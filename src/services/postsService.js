const db = require("../db/database");

const getAllPosts = () => {
  return db.prepare("SELECT * FROM posts").all();
};

const getPostById = (id) => {
  return db.prepare("SELECT * FROM posts WHERE id = ?").get(id);
};

const createPost = (post) => {
  const statement = db.prepare(
    `
    INSERT INTO posts (title, content, authorId)
        VALUES (?, ?, ?)
    `,
  );

  const result = statement.run(post.title, post.content, post.authorId);

  return {
    id: result.lastInsertRowId,
    title: post.title,
    content: post.content,
    authorId: post.authorId,
  };
};

const deletePost = (id) => {
  const statement = db.prepare(
    `
        DELETE FROM posts
        WHERE id = ?
        `,
  );

  const result = statement.run(id);

  return result.changes;
};

const updatePost = (id, post) => {
  const existingPost = getPostById(id);

  if (!existingPost) {
    throw new Error("Post not found");
  }

  const statement = db.prepare(
    `
        UPDATE posts
        SET title = ?, content = ?, authorId = ?
        WHERE id = ?
    `,
  );

  const result = statement.run(
    post.title || existingPost.title,
    post.content || existingPost.content,
    post.authorId || existingPost.authorId,
    id,
  );

  return result.changes;
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  deletePost,
  updatePost,
};

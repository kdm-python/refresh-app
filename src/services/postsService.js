const db = require("../db/database");

const POST_SELECT = `
  SELECT
    posts.id,
    posts.title,
    posts.content,
    posts.authorId,
    users.name AS author
  FROM posts
  JOIN users ON posts.authorId = users.id
`;

const getAllPosts = () => {
  return db
    .prepare(
      `
      ${POST_SELECT}
      ORDER BY posts.id DESC
    `,
    )
    .all();
};

const getPostById = (id) => {
  return db
    .prepare(
      `
      ${POST_SELECT}
      WHERE posts.id = ?
    `,
    )
    .get(id);
};

const getPostsByAuthor = (authorId) => {
  return db
    .prepare(
      `
      ${POST_SELECT}
      WHERE posts.authorId = ?
    `,
    )
    .all(authorId);
};

const createPost = ({ title, content, authorId }) => {
  if (!title || !content || !authorId) {
    throw new Error("title, content and authorId are required");
  }

  const result = db
    .prepare(
      `
      INSERT INTO posts (title, content, authorId)
      VALUES (?, ?, ?)
    `,
    )
    .run(title, content, authorId);

  return getPostById(result.lastInsertRowid);
};

const deletePost = (id) => {
  const result = db
    .prepare(
      `
      DELETE FROM posts
      WHERE id = ?
    `,
    )
    .run(id);

  if (result.changes === 0) {
    throw new Error("Post not found");
  }

  return { id };
};

const updatePost = (id, post) => {
  const existingPost = getPostById(id);

  if (!existingPost) {
    throw new Error("Post not found");
  }

  const title = post.title ?? existingPost.title;
  const content = post.content ?? existingPost.content;
  const authorId = post.authorId ?? existingPost.authorId;

  db.prepare(
    `
    UPDATE posts
    SET title = ?, content = ?, authorId = ?
    WHERE id = ?
  `,
  ).run(title, content, authorId, id);

  return getPostById(id);
};

module.exports = {
  getAllPosts,
  getPostById,
  getPostsByAuthor,
  createPost,
  deletePost,
  updatePost,
};

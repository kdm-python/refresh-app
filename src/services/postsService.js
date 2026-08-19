const db = require("../db/database");
const { createUsersService } = require("./usersService");
const NotFoundError = require("../errors/NotFoundError");

const createPostsService = (
  database = db,
  userService = createUsersService(database),
) => {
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
    return database
      .prepare(
        `
        ${POST_SELECT}
        ORDER BY posts.id DESC
      `,
      )
      .all();
  };

  const getPostById = (id) => {
    return database
      .prepare(
        `
        ${POST_SELECT}
        WHERE posts.id = ?
      `,
      )
      .get(id);
  };

  const createPost = ({ title, content, authorId }) => {
    if (!userService.getUserById(authorId)) {
      throw new NotFoundError("Author ID does not exist");
    }

    const result = database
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
    const result = database
      .prepare(
        `
        DELETE FROM posts
        WHERE id = ?
      `,
      )
      .run(id);

    if (result.changes === 0) {
      throw new NotFoundError("Post not found");
    }

    return { id };
  };

  const updatePost = (id, post) => {
    const existingPost = getPostById(id);

    if (!existingPost) {
      throw new NotFoundError("Post not found");
    }

    const title = post.title ?? existingPost.title;
    const content = post.content ?? existingPost.content;
    const authorId = post.authorId ?? existingPost.authorId;

    if (!userService.getUserById(authorId)) {
      throw new NotFoundError("Author ID does not exist");
    }

    database
      .prepare(
        `
        UPDATE posts
        SET title = ?, content = ?, authorId = ?
        WHERE id = ?
      `,
      )
      .run(title, content, authorId, id);

    return getPostById(id);
  };

  return {
    getAllPosts,
    getPostById,
    createPost,
    deletePost,
    updatePost,
  };
};

module.exports = createPostsService();
module.exports.createPostsService = createPostsService;

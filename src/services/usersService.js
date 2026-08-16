const db = require("../db/database");

const getAllUsers = () => {
  return db.prepare("SELECT * FROM users").all();
};

const getUserById = (id) => {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
};

// const getUserById = (id) => {
//     throw new Error("Testing error middleware");
// };

const createUser = (user) => {
  const statement = db.prepare(
    `
    INSERT INTO users (name, email)
        VALUES (?, ?)
    `,
  );

  const result = statement.run(user.name, user.email);

  return {
    id: result.lastInsertRowId,
    name: user.name,
    email: user.email,
  };
};

const updateUser = (id, user) => {
  const existingUser = getUserById(id);

  if (!existingUser) {
    throw new Error("User not found");
    // return 0; // User not found
  }

  const statement = db.prepare(
    `
        UPDATE users
        SET name = ?, email = ?
        WHERE id = ?
        `,
  );

  const result = statement.run(
    user.name || existingUser.name,
    user.email || existingUser.email,
    id,
  );

  return result.changes;
};

const deleteUser = (id) => {
  const statement = db.prepare(
    `
        DELETE FROM users
        WHERE id = ?
        `,
  );

  const result = statement.run(id);

  return result.changes;
};

const getUserPosts = (authorId) => {
  // Check if the user exists
  const user = getUserById(authorId);
  if (!user) {
    return null; // User not found
  }

  return db
    .prepare(
      `
      SELECT posts.id, posts.title, posts.content, posts.authorId
      FROM posts
      WHERE posts.authorId = ?
    `,
    )
    .all(authorId);
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  deleteUser,
  updateUser,
  getUserPosts,
};

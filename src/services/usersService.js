const db = require("../db/database");
const NotFoundError = require("../errors/NotFoundError");
const UniqueError = require("../errors/UniqueError");

const getAllUsers = () => {
  return db.prepare("SELECT * FROM users").all();
};

const getUserById = (id) => {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
};

const checkUniqueUser = (name, email, excludeId = null) => {
  const existingUser = db
    .prepare(
      `
      SELECT id, name, email
      FROM users
      WHERE (name = ? OR email = ?)
      AND (? IS NULL OR id != ?)
      `,
    )
    .get(name, email, excludeId, excludeId);

  if (!existingUser) {
    return;
  }

  if (existingUser.name === name) {
    throw new UniqueError(`'${name}' already exists`);
  }

  if (existingUser.email === email) {
    throw new UniqueError(`'${email}' already exists`);
  }
};

const getUserPosts = (userId) => {
  const user = getUserById(userId);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return db
    .prepare(
      `
      SELECT *
      FROM posts
      WHERE authorId = ?
      `,
    )
    .all(userId);
};

const createUser = (user) => {
  const { name, email } = user;

  checkUniqueUser(name, email);

  const result = db
    .prepare(
      `
      INSERT INTO users (name, email)
      VALUES (?, ?)
      `,
    )
    .run(name, email);

  return {
    id: result.lastInsertRowid,
    name,
    email,
  };
};

const updateUser = (id, user) => {
  const existingUser = getUserById(id);

  if (!existingUser) {
    throw new NotFoundError("User not found");
  }

  const name = user.name ?? existingUser.name;
  const email = user.email ?? existingUser.email;

  checkUniqueUser(name, email, id);

  db.prepare(
    `
    UPDATE users
    SET name = ?, email = ?
    WHERE id = ?
    `,
  ).run(name, email, id);

  return getUserById(id);
};

const deleteUser = (id) => {
  const result = db
    .prepare(
      `
      DELETE FROM users
      WHERE id = ?
      `,
    )
    .run(id);

  if (result.changes === 0) {
    throw new NotFoundError("User not found");
  }

  return { id };
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  deleteUser,
  updateUser,
  getUserPosts,
};

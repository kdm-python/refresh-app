const usersService = require("../services/usersService");

const getAllUsers = (req, res) => {
  const users = usersService.getAllUsers();

  res.json(users);
};

const getUserById = (req, res, next) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const user = usersService.getUserById(userId);

    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (err) {
    next(err);
  }
};

const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required",
    });
  }

  console.log(`User created: ${name} (${email})`);

  const user = usersService.createUser({
    name,
    email,
  });

  res.status(201).json(user);
};

const updateUser = (req, res) => {
  const id = parseInt(req.params.id, 10);

  // Check name, email or both are provided in the request body
  if (!req.body.name && !req.body.email) {
    return res.status(400).json({
      error: "Name or email is required",
    });
  }

  const updated = usersService.updateUser(id, req.body);

  if (updated) {
    res.json({
      message: "User updated",
    });
  } else {
    res.status(404).json({
      error: "User not found",
    });
  }
};

const deleteUser = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const deleted = usersService.deleteUser(id);

  if (deleted) {
    res.json({
      message: "User deleted",
    });
  } else {
    res.status(404).json({
      error: "User not found",
    });
  }
};

const getUserPosts = (req, res) => {
  const authorId = parseInt(req.params.id, 10);

  const posts = usersService.getUserPosts(authorId);

  if (posts) {
    res.json(posts);
  } else {
    res.status(404).json({
      error: "User not found",
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUserPosts,
};

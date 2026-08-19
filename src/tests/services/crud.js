const fs = require("fs");
const path = require("path");
const { createDatabase } = require("../../db/database");
const { createUsersService } = require("../../services/usersService");
const { createPostsService } = require("../../services/postsService");
const usersSeed = require("../data/users.json");
const postsSeed = require("../data/posts.json");

const testDbPath = path.resolve(__dirname, "../../../data/test-users.db");

const assert = (condition, message) => {
  if (!condition) {
    throw new Error(message);
  }
};

const runCrudTests = () => {
  fs.rmSync(testDbPath, { force: true });

  const db = createDatabase(testDbPath);
  const usersService = createUsersService(db);
  const postsService = createPostsService(db);

  try {
    usersSeed.forEach((user) => {
      usersService.createUser(user);
    });

    postsSeed.forEach((post) => {
      postsService.createPost(post);
    });

    assert(
      usersService.getAllUsers().length === usersSeed.length,
      "Users were not populated",
    );
    assert(
      postsService.getAllPosts().length === postsSeed.length,
      "Seed posts were not populated",
    );

    const createdUser = usersService.createUser({
      name: "Dana",
      email: "dana@example.com",
    });
    assert(createdUser.name === "Dana", "Created user name mismatch");

    const firstUser = usersService.getUserById(1);
    assert(
      firstUser && firstUser.email === "alice@example.com",
      "First user lookup failed",
    );

    const createdPost = postsService.createPost({
      title: "Test post",
      content: "Test content",
      authorId: firstUser.id,
    });

    assert(createdPost.title === "Test post", "Post creation failed");
    assert(
      postsService.getAllPosts().length === postsSeed.length + 1,
      "Post count mismatch",
    );

    const userPosts = usersService.getUserPosts(firstUser.id);
    assert(userPosts.length >= 1, "User posts lookup failed");

    const updatedPost = postsService.updatePost(createdPost.id, {
      title: "Updated title",
      content: "Updated content",
    });

    assert(updatedPost.title === "Updated title", "Post update failed");

    postsService.deletePost(updatedPost.id);
    assert(
      postsService.getPostById(updatedPost.id) === undefined,
      "Post deletion failed",
    );

    const deletedUser = usersService.deleteUser(createdUser.id);
    assert(deletedUser.id === createdUser.id, "User deletion failed");

    const remainingUsers = usersService.getAllUsers();
    assert(remainingUsers.length === usersSeed.length, "User cleanup failed");

    console.log("CRUD service tests passed");
  } finally {
    db.close();
    fs.rmSync(testDbPath, { force: true });
  }
};

try {
  runCrudTests();
} catch (error) {
  console.error("CRUD service tests failed");
  console.error(error.stack || error.message);
  process.exit(1);
}

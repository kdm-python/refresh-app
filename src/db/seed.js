const db = require("./database");

const users = [
  { name: "Alice", email: "alice@test.com" },
  { name: "Bob", email: "bob@test.com" },
  { name: "Kyle", email: "kyle@kdm.co.uk" },
];

const posts = [
  { title: "title", content: "content", authorId: 1 },
  { title: "title two", content: "content two", authorId: 1 },
  { title: "title three", content: "content three", authorId: 2 },
]

const insertUsers = db.prepare("INSERT INTO users (name, email) VALUES (?, ?)");
const insertPosts = db.prepare("INSERT INTO posts (title, content, authorId) VALUES (?, ?, ?)");

users.forEach((u) => {
  insertUsers.run(u.name, u.email);
});

posts.forEach((p) => {
  insertPosts.run(p.title, p.content, p.authorId);
});

const userRecords = db.prepare("SELECT * FROM users").all();
const postRecords = db.prepare("SELECT * FROM posts").all();

console.log("Seeded users:", userRecords);
console.log("Seeded posts:", postRecords);

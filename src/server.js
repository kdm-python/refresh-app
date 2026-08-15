require("dotenv").config();

// const morgan = require("morgan");

const express = require("express");
const middleware = require("./middleware");

const adminRouter = require("./routes/admin");
const healthRouter = require("./routes/health");
const usersRouter = require("./routes/users");
const postsRouter = require("./routes/posts");

const app = express();

const PORT = process.env.PORT || 3000;

// parsing
app.use(express.json());

// global middleware
app.use(middleware.logger);
//app.use(middleware.requestId);

console.log("notFound:", middleware.notFound);
console.log("errorHandler:", middleware.errorHandler);

// routes
app.use("/api", healthRouter);
app.use("/api/users", usersRouter);
app.use("/api/posts", postsRouter);
app.use("/api/admin", adminRouter);

// 404 handler
app.use(middleware.notFound);

// error handler
app.use(middleware.errorHandler);

app.get("/", (req, res) => {
  res.send("<h1>Refresh app running</h1>");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

require("dotenv").config();

// const morgan = require("morgan");

const express = require("express");
const middleware = require("./middleware/middleware");

const healthRouter = require("./routes/health");
const usersRouter = require("./routes/users");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(middleware.logger);

app.use("/api", healthRouter);
app.use("/api/users", usersRouter);

app.use(middleware.errorHandle);

app.get("/", (req, res) => {
  res.send("<h1>Refresh app running</h1>");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

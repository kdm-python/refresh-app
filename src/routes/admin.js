const express = require("express");
// const adminController = require("../controllers/adminController");
const middleware = require("../middleware");

const router = express.Router();

router.use(middleware.requireApiKey);

router.get("/", (req, res) => {
  res.json({ message: "Welcome to the admin route" });
});

// router.get("/t", adminController.welcomeUser);

module.exports = router;

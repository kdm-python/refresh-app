const express = require("express");

const router = express.Router();

router.get("/health", (req, res) => {
  console.log(req.timestamp);
  res.json({ status: "ok" });
});

module.exports = router;

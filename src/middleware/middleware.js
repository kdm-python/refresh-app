const logger = function (req, res, next) {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    
    // console.log(
    //   `${req.method} ${req.originalUrl} ${res.statusCode} ${req.get("User-Agent")}`,
    // );
    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`,
    );
  });

  next();
};

const errorHandle = function (err, req, res, next) {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
  next();
};

module.exports = {
  logger,
  errorHandle,
};

const logger = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;

    console.log(
      `[${req.requestId}] ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms  ${req.get("User-Agent")}`,
    );

    // console.log(
    //   `${req.method} ${req.originalUrl} ${res.statusCode} ${req.get("User-Agent")}`,
    // );

    // console.log(`[${req.requestId}] ${req.method} ${req.originalUrl}`);
  });

  next();
};

module.exports = {
  logger,
};

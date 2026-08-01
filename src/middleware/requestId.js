const requestId = (req, res, next) => {
  req.requestId = Math.random().toString(36).substring(2, 8);

  next();
};

module.exports = {
  requestId,
};

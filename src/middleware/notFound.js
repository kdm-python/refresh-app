const notFound = (req, res, next) => {
  next();
};

module.exports = {
  notFound,
};

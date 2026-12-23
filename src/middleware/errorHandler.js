const errorHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status || 500;
  if (status >= 500) console.error(error);
  res.status(status).send({
    message: status >= 500 ? "something went wrong" : error.message,
  });
};

module.exports = errorHandler;

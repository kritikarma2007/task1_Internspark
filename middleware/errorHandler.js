const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;
  let errors = undefined;

  if (err.name === 'ValidationError') {
    statusCode = 400;
    errors = Object.values(err.errors).map(errorItem => errorItem.message);
    message = 'Validation failed';
  } else if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
  }

  res.status(statusCode).json({
    message,
    ...(errors ? { errors } : {}),
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};

module.exports = errorHandler;




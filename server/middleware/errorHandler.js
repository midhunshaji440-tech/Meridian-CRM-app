export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.name === 'ValidationError') {
    const errors = Object.fromEntries(Object.entries(error.errors).map(([key, value]) => [key, value.message]));
    return res.status(422).json({ message: 'Please check the submitted fields.', errors });
  }
  if (error.code === 11000) return res.status(409).json({ message: 'An account with this email already exists.' });
  if (error.name === 'CastError') return res.status(400).json({ message: 'The requested record is invalid.' });
  console.error(error);
  res.status(error.status || 500).json({ message: error.message || 'Something went wrong.' });
}

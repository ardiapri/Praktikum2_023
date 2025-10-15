const notFound = (req, res, next) => {
  res.status(404).json({ message: '404 Not Found' });
};

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Terjadi kesalahan pada server' });
};

module.exports = { notFound, errorHandler };

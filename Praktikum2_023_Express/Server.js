const express = require('express');
const app = express();
const booksRoute = require('./routes/books'); // pastikan folder sesuai
const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Middleware global
app.use(express.json());
app.use(logger);

// Routing utama
app.use('/books', booksRoute);

// Middleware error handling
app.use(notFound);
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));

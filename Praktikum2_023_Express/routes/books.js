const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Lokasi file data buku
const dataPath = path.join(__dirname, '../data/books.json');

// Fungsi bantu untuk baca & tulis file JSON
const readBooks = () => {
  const data = fs.readFileSync(dataPath);
  return JSON.parse(data);
};
const writeBooks = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// 📘 GET semua buku
router.get('/', (req, res) => {
  const books = readBooks();
  res.json(books);
});

// ➕ POST tambah buku baru
router.post('/', (req, res) => {
  const books = readBooks();
  const newBook = req.body;

  // Validasi sederhana
  if (!newBook.title || !newBook.author || !newBook.year) {
    return res.status(400).json({ message: 'Semua field (title, author, year) wajib diisi' });
  }

  newBook.id = books.length ? books[books.length - 1].id + 1 : 1;
  books.push(newBook);
  writeBooks(books);
  res.status(201).json({ message: 'Buku berhasil ditambahkan', data: newBook });
});

// ✏️ PUT ubah buku
router.put('/:id', (req, res) => {
  const books = readBooks();
  const id = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === id);

  if (index === -1) return res.status(404).json({ message: 'Buku tidak ditemukan' });

  books[index] = { id, ...req.body };
  writeBooks(books);
  res.json({ message: 'Buku berhasil diupdate', data: books[index] });
});

// ❌ DELETE hapus buku
router.delete('/:id', (req, res) => {
  const books = readBooks();
  const id = parseInt(req.params.id);
  const filtered = books.filter(b => b.id !== id);

  if (filtered.length === books.length) {
    return res.status(404).json({ message: 'Buku tidak ditemukan' });
  }

  writeBooks(filtered);
  res.json({ message: 'Buku berhasil dihapus' });
});

module.exports = router;

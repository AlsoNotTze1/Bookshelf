// =========================================
// 📚 Bookshelf App - Main Script - rafa
// ========================================

// Key untuk localStorage
const STORAGE_KEY = 'BOOKSHELF_APP';
let books = [];

// -------------------------------
// 🔹 Fungsi penyimpanan data
// -------------------------------
function saveBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function loadBooks() {
  const serializedData = localStorage.getItem(STORAGE_KEY);
  if (serializedData) {
    books = JSON.parse(serializedData);
  }
}

// -------------------------------
// 🔹 Render buku ke halaman
// -------------------------------
function renderBooks() {
  const incompleteBookList = document.getElementById('incompleteBookList');
  const completeBookList = document.getElementById('completeBookList');

  incompleteBookList.innerHTML = '';
  completeBookList.innerHTML = '';

  for (const book of books) {
    const bookElement = createBookElement(book);
    if (book.isComplete) {
      completeBookList.append(bookElement);
    } else {
      incompleteBookList.append(bookElement);
    }
  }
}

// -------------------------------
// 🔹 Buat elemen HTML buku
// -------------------------------
function createBookElement(book) {
  const title = document.createElement('h3');
  title.dataset.testid = 'bookItemTitle';
  title.textContent = book.title;

  const author = document.createElement('p');
  author.dataset.testid = 'bookItemAuthor';
  author.textContent = `Penulis: ${book.author}`;

  const year = document.createElement('p');
  year.dataset.testid = 'bookItemYear';
  year.textContent = `Tahun: ${book.year}`;

  const toggleButton = document.createElement('button');
  toggleButton.dataset.testid = 'bookItemIsCompleteButton';
  toggleButton.textContent = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';
  toggleButton.addEventListener('click', () => toggleBookStatus(book.id));

  const deleteButton = document.createElement('button');
  deleteButton.dataset.testid = 'bookItemDeleteButton';
  deleteButton.textContent = 'Hapus Buku';
  deleteButton.addEventListener('click', () => deleteBook(book.id));

  const editButton = document.createElement('button');
  editButton.dataset.testid = 'bookItemEditButton';
  editButton.textContent = 'Edit Buku';
  editButton.addEventListener('click', () => editBook(book.id));

  const buttonContainer = document.createElement('div');
  buttonContainer.append(toggleButton, deleteButton, editButton);

  const container = document.createElement('div');
  container.dataset.bookid = book.id;
  container.dataset.testid = 'bookItem';
  container.append(title, author, year, buttonContainer);

  return container;
}

// -------------------------------
// 🔹 Tambahkan buku baru
// -------------------------------
document.getElementById('bookForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('bookFormTitle').value.trim();
  const author = document.getElementById('bookFormAuthor').value.trim();
  const year = Number(document.getElementById('bookFormYear').value);
  const isComplete = document.getElementById('bookFormIsComplete').checked;

  if (!title || !author || !year) return alert('Semua kolom harus diisi!');

  const newBook = {
    id: +new Date(),
    title,
    author,
    year,
    isComplete,
  };

  books.push(newBook);
  saveBooks();
  renderBooks();
  e.target.reset();
});

// -------------------------------
// 🔹 Ubah status buku (pindah rak)
// -------------------------------
function toggleBookStatus(bookId) {
  const book = books.find((b) => b.id === bookId);
  if (!book) return;

  book.isComplete = !book.isComplete;
  saveBooks();
  renderBooks();
}

// -------------------------------
// 🔹 Hapus buku
// -------------------------------
function deleteBook(bookId) {
  const confirmDelete = confirm('Yakin ingin menghapus buku ini?');
  if (!confirmDelete) return;

  books = books.filter((b) => b.id !== bookId);
  saveBooks();
  renderBooks();
}

// -------------------------------
// 🔹 Edit buku
// -------------------------------
function editBook(bookId) {
  const book = books.find((b) => b.id === bookId);
  if (!book) return;

  const newTitle = prompt('Edit judul buku:', book.title);
  const newAuthor = prompt('Edit penulis:', book.author);
  const newYear = prompt('Edit tahun:', book.year);

  if (newTitle && newAuthor && newYear) {
    book.title = newTitle;
    book.author = newAuthor;
    book.year = Number(newYear);
    saveBooks();
    renderBooks();
  }
}

// -------------------------------
// 🔹 Cari buku (opsional)
// -------------------------------
document.getElementById('searchBook').addEventListener('submit', (e) => {
  e.preventDefault();
  const query = document.getElementById('searchBookTitle').value.toLowerCase();

  const filtered = books.filter((book) => book.title.toLowerCase().includes(query));

  const incompleteBookList = document.getElementById('incompleteBookList');
  const completeBookList = document.getElementById('completeBookList');
  incompleteBookList.innerHTML = '';
  completeBookList.innerHTML = '';

  for (const book of filtered) {
    const bookElement = createBookElement(book);
    if (book.isComplete) completeBookList.append(bookElement);
    else incompleteBookList.append(bookElement);
  }
});

// -------------------------------
// 🔹 Saat halaman dimuat
// -------------------------------
window.addEventListener('DOMContentLoaded', () => {
  loadBooks();
  renderBooks();
});

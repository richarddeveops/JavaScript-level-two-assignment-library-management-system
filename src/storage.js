const STORAGE_KEY = "libra-books";

function loadBooks() {
  let savedBooks = localStorage.getItem(STORAGE_KEY);

  if (savedBooks === null) {
    return [];
  }

  let books = JSON.parse(savedBooks);

  if (Array.isArray(books)) {
    return books;
  }

  return [];
}

function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}
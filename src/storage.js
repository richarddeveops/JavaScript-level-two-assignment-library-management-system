const STORAGE_KEY = "libra-books";

function loadBooks() {
  let savedBooks = localStorage.getItem(STORAGE_KEY);

  if (savedBooks === null) {
    return [];
  }

  return JSON.parse(savedBooks);
}

function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}
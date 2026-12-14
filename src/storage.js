const STORAGE_KEY = "libra-books";

// These sample titles make the library useful when it is opened for the first time.
const demoBooks = [
  {
    id: 1,
    title: "Things Fall Apart",
    author: "Chinua Achebe",
    genre: "Fiction",
    year: "1958",
    cover: "https://covers.openlibrary.org/b/isbn/9780385474542-L.jpg",
    status: "Available"
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Personal Development",
    year: "2018",
    cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    status: "Available"
  },
  {
    id: 3,
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Technology",
    year: "2008",
    cover: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    status: "Borrowed"
  },
  {
    id: 4,
    title: "The Pragmatic Programmer",
    author: "David Thomas and Andrew Hunt",
    genre: "Technology",
    year: "1999",
    cover: "https://covers.openlibrary.org/b/isbn/9780201616224-L.jpg",
    status: "Available"
  },
  {
    id: 5,
    title: "Deep Work",
    author: "Cal Newport",
    genre: "Personal Development",
    year: "2016",
    cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    status: "Borrowed"
  },
  {
    id: 6,
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    genre: "Business",
    year: "1997",
    cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
    status: "Available"
  },
  {
    id: 7,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genre: "Business",
    year: "2020",
    cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
    status: "Available"
  },
  {
    id: 8,
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    year: "1988",
    cover: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
    status: "Available"
  }
];

// Load saved books. If storage is empty, save and use the sample books.
function loadBooks() {
  let savedBooks = localStorage.getItem(STORAGE_KEY);

  if (!savedBooks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoBooks));
    return demoBooks;
  } else {
    return JSON.parse(savedBooks);
  }
}

// Save the latest book array in the browser.
function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

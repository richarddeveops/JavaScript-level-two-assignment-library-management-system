const bookTitleInput = document.getElementById("bookTitle");
const bookAuthorInput = document.getElementById("bookAuthor");
const bookGenreInput = document.getElementById("bookGenre");
const bookYearInput = document.getElementById("bookYear");
const bookCoverInput = document.getElementById("bookCover");
const bookStatusInput = document.getElementById("bookStatus");
const addBookButton = document.getElementById("addBookButton");

const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const statusFilter = document.getElementById("statusFilter");
const sortSelect = document.getElementById("sortSelect");

let editingBookId = "";

let books = [
  {id: "1",title: "Things Fall Apart",author: "Chinua Achebe",genre: "Fiction",year: "1958",cover: "https://covers.openlibrary.org/b/isbn/9780385474542-L.jpg",status: "Available"},
  {id: "2",title: "Atomic Habits",author: "James Clear",genre: "Personal Development",year: "2018",cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",status: "Available"},
  {id: "3",title: "Clean Code",author: "Robert C. Martin",genre: "Technology",year: "2008",cover: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",status: "Borrowed"},
  {id: "4",title: "The Pragmatic Programmer",author: "David Thomas and Andrew Hunt",genre: "Technology",year: "1999",cover: "https://covers.openlibrary.org/b/isbn/9780201616224-L.jpg",status: "Available"},
  {id: "5",title: "Deep Work",author: "Cal Newport",genre: "Personal Development",year: "2016",cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",status: "Borrowed"},
  {id: "6",title: "Rich Dad Poor Dad",author: "Robert T. Kiyosaki",genre: "Business",year: "1997",cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",status: "Available"},
  {id: "7",title: "The Psychology of Money",author: "Morgan Housel",genre: "Business",year: "2020",cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",status: "Available"},
  {id: "8",title: "The Alchemist",author: "Paulo Coelho",genre: "Fiction",year: "1988",cover: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",status: "Available"}
];

const savedBooks = localStorage.getItem("books");
if (savedBooks) {
  const parsed = JSON.parse(savedBooks);
  if (parsed.length > 0) {
    books = parsed;
  }
} else {
  localStorage.setItem("books", JSON.stringify(books));
}

const updateStatistics = () => {
  let availableCount = 0;
  let borrowedCount = 0;

  books.forEach((book) => {
    if (book.status === "Available") {
      availableCount++;
    } else {
      borrowedCount++;
    }
  });

  document.getElementById("totalBooks").textContent = books.length;
  document.getElementById("availableBooks").textContent = availableCount;
  document.getElementById("borrowedBooks").textContent = borrowedCount;
};

const makeFallbackCover = (title) => {
  return `
    <div class="fallback-cover">
      <span class="fallback-brand">LIBRA</span>
      <span class="fallback-text">Cover unavailable</span>
      <small>${title}</small>
    </div>
  `;
};

const displayBooks = () => {
  const displayDiv = document.getElementById("displayBooks");
  displayDiv.innerHTML = "";

  const searchText = searchInput.value.toLowerCase().trim();
  const selectedGenre = genreFilter.value;
  const selectedStatus = statusFilter.value;
  const sortBy = sortSelect.value;

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchText) ||
      book.author.toLowerCase().includes(searchText);

    const matchesGenre =
      selectedGenre === "All" || book.genre === selectedGenre;

    const matchesStatus =
      selectedStatus === "All" || book.status === selectedStatus;

    return matchesSearch && matchesGenre && matchesStatus;
  });

  if (sortBy === "az") {
    filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "year") {
    filteredBooks.sort((a, b) => Number(b.year) - Number(a.year));
  } else {
    filteredBooks.sort((a, b) => Number(b.id) - Number(a.id));
  }

  if (books.length === 0) {
    displayDiv.innerHTML = "<p>No books in the library.</p>";
  } else if (filteredBooks.length === 0) {
    displayDiv.innerHTML = "<p>No matching books found.</p>";
  } else {
    filteredBooks.forEach((book) => {
      let statusClass = "";
      let toggleText = "";

      if (book.status === "Available") {
        statusClass = "status-available";
        toggleText = "Mark borrowed";
      } else {
        statusClass = "status-borrowed";
        toggleText = "Mark available";
      }

      let coverHTML = "";
      if (book.cover) {
        coverHTML = `
          <img
            src="${book.cover}"
            alt="${book.title}"
            onerror="this.parentElement.innerHTML = makeFallbackCover('${book.title}')"
          />
        `;
      } else {
        coverHTML = makeFallbackCover(book.title);
      }

      const bookCard = document.createElement("article");
      bookCard.className = "book-card";
      bookCard.innerHTML = `
        <div class="book-cover">
          ${coverHTML}
        </div>
        <div class="book-info">
          <span class="book-genre">${book.genre}</span>
          <h3 class="book-title">${book.title}</h3>
          <p class="book-author">${book.author}</p>
          <p class="book-year">Published ${book.year}</p>

          <div class="book-footer">
            <span class="status-badge ${statusClass}">${book.status}</span>
            <div class="book-actions">
              <button type="button" class="btn-status" onclick="changeStatus('${book.id}')">
                ${toggleText}
              </button>
              <button type="button" class="btn-edit" onclick="editBook('${book.id}')">
                Edit
              </button>
              <button type="button" class="btn-delete" onclick="deleteBook('${book.id}')">
                Delete
              </button>
            </div>
          </div>
        </div>
      `;
      displayDiv.appendChild(bookCard);
    });
  }

  updateStatistics();
};

const resetForm = () => {
  bookTitleInput.value = "";
  bookAuthorInput.value = "";
  bookYearInput.value = "";
  bookCoverInput.value = "";
  bookGenreInput.value = "Fiction";
  bookStatusInput.value = "Available";
  editingBookId = "";
  addBookButton.textContent = "Add Book";
};

const addBook = () => {
  const title = bookTitleInput.value.trim();
  const author = bookAuthorInput.value.trim();
  const genre = bookGenreInput.value.trim();
  const year = bookYearInput.value.trim();
  const cover = bookCoverInput.value.trim();
  const status = bookStatusInput.value.trim();

  if (!title || !author || !genre || !year || !status) {
    const errorMessage = document.getElementById("errorMessage");
    errorMessage.classList.add("animate__tada");
    errorMessage.style.display = "block";
    errorMessage.innerHTML = "Please fill in all fields.";
    setTimeout(() => {
      errorMessage.innerHTML = "";
      errorMessage.style.display = "none";
      errorMessage.classList.remove("animate__tada");
    }, 3000);
  } else {
    if (editingBookId) {
      const targetBook = books.find(
        (book) => String(book.id) === String(editingBookId)
      );
      if (targetBook) {
        targetBook.title = title;
        targetBook.author = author;
        targetBook.genre = genre;
        targetBook.year = year;
        targetBook.cover = cover;
        targetBook.status = status;
      }
    } else {
      const newBook = {
        id: Date.now().toString(),
        title,
        author,
        genre,
        year,
        cover,
        status
      };
      books.push(newBook);
    }

    localStorage.setItem("books", JSON.stringify(books));
    resetForm();
    displayBooks();
  }
};

const editBook = (id) => {
  const targetBook = books.find((book) => String(book.id) === String(id));

  if (targetBook) {
    bookTitleInput.value = targetBook.title;
    bookAuthorInput.value = targetBook.author;
    bookGenreInput.value = targetBook.genre;
    bookYearInput.value = targetBook.year;
    bookCoverInput.value = targetBook.cover;
    bookStatusInput.value = targetBook.status;
    editingBookId = targetBook.id;
    addBookButton.textContent = "Save Changes";
    bookTitleInput.focus();
  }
};

const changeStatus = (id) => {
  const targetBook = books.find((book) => String(book.id) === String(id));

  if (targetBook) {
    if (targetBook.status === "Available") {
      targetBook.status = "Borrowed";
    } else {
      targetBook.status = "Available";
    }

    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
  }
};

const deleteBook = (id) => {
  if (confirm("Are you sure you want to delete this book?")) {
    books = books.filter((book) => String(book.id) !== String(id));
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
  }
};

displayBooks();
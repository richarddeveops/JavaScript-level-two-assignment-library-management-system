let books = loadBooks();
let editingBookId = "";

function getSelectedBookId() {
  let pageAddress = window.location.search;
  let idPosition = pageAddress.indexOf("id=");

  if (idPosition === -1) {
    return "";
  }

  return pageAddress.slice(idPosition + 3);
}

function findBook(id) {
  return books.find(function(book) {
    return String(book.id) === String(id);
  });
}

function loadTheme() {
  let savedTheme = localStorage.getItem("libra-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }

  let themeToggle = document.getElementById("theme-toggle");
  if (themeToggle !== null) themeToggle.checked = savedTheme === "dark";

  let settingsToggle = document.getElementById("settings-theme-toggle");
  if (settingsToggle !== null) settingsToggle.checked = savedTheme === "dark";
}

function changeTheme() {
  let themeToggle = document.getElementById("theme-toggle");
  let settingsToggle = document.getElementById("settings-theme-toggle");
  let isDark = themeToggle !== null ? themeToggle.checked : settingsToggle.checked;

  localStorage.setItem("libra-theme", isDark ? "dark" : "light");
  if (isDark === true) {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }

  if (themeToggle !== null) themeToggle.checked = isDark;
  if (settingsToggle !== null) settingsToggle.checked = isDark;
}

function escapeHTML(value) {
  let safeValue = "";
  value = String(value);

  for (let i = 0; i < value.length; i++) {
    if (value[i] === "&") safeValue += "&amp;";
    else if (value[i] === "<") safeValue += "&lt;";
    else if (value[i] === ">") safeValue += "&gt;";
    else if (value[i] === '"') safeValue += "&quot;";
    else if (value[i] === "'") safeValue += "&#39;";
    else safeValue += value[i];
  }
  return safeValue;
}

function updateStatistics() {
  let total = document.getElementById("total-books");
  let available = document.getElementById("available-books");
  let borrowed = document.getElementById("borrowed-books");
  let availableCount = 0;
  let borrowedCount = 0;

  for (let i = 0; i < books.length; i++) {
    if (books[i].status === "Available") availableCount++;
    else if (books[i].status === "Borrowed") borrowedCount++;
  }

  if (total !== null) total.innerHTML = books.length;
  if (available !== null) available.innerHTML = availableCount;
  if (borrowed !== null) borrowed.innerHTML = borrowedCount;
}

function makeFallbackCover(extraClass) {
  let coverClass = extraClass === undefined ? "" : " " + extraClass;

  return '<div class="cover-placeholder' + coverClass + '">' +
    '<span class="fallback-brand">LIBRA</span>' +
    '<strong>Cover unavailable</strong>' +
    '<small>Please update this book cover</small>' +
    '</div>';
}

function makeBookCard(book) {
  let cover = "";

  if (book.cover !== "") {
    cover = '<img class="book-cover" src="' + book.cover +
      '" onerror="this.parentElement.innerHTML = makeFallbackCover();" alt="Book cover">';
  } else {
    cover = makeFallbackCover();
  }

  let statusClass = book.status === "Available" ? "available" : "borrowed";
  let nextStatus = book.status === "Available" ? "Mark borrowed" : "Mark available";

  return '<article class="book-card">' +
    '<a class="book-cover-link" href="book-details.html?id=' + book.id + '"><div class="cover-area">' + cover + '</div></a>' +
    '<div class="book-details"><span class="book-genre">' + escapeHTML(book.genre) + '</span>' +
    '<h3><a href="book-details.html?id=' + book.id + '">' + escapeHTML(book.title) + '</a></h3>' +
    '<p class="book-author">by ' + escapeHTML(book.author) + '</p>' +
    '<div class="book-meta"><span>Published</span><strong>' + escapeHTML(book.year) + '</strong></div>' +
    '<div class="book-card-bottom"><span class="status ' + statusClass + '">' + escapeHTML(book.status) + '</span></div>' +
    '<div class="book-actions"><button type="button" onclick="changeStatus(' + book.id + ')">' + nextStatus + '</button>' +
    '<button type="button" onclick="editBook(' + book.id + ')">Edit</button>' +
    '<button class="delete-action" type="button" onclick="deleteBook(' + book.id + ')">Delete</button></div></div></article>';
}

function displayBooks() {
  let bookList = document.getElementById("book-list");
  if (bookList === null) return;

  let searchText = document.getElementById("book-search").value.toLowerCase().trim();
  let selectedGenre = document.getElementById("genre-filter").value;
  let selectedStatus = document.getElementById("status-filter").value;
  let sortType = document.getElementById("sort-books").value;

  let filteredBooks = books.filter(function(book) {
    let matchesSearch = book.title.toLowerCase().indexOf(searchText) !== -1 ||
      book.author.toLowerCase().indexOf(searchText) !== -1;
    let matchesGenre = selectedGenre === "All" || book.genre === selectedGenre;
    let matchesStatus = selectedStatus === "All" || book.status === selectedStatus;
    return matchesSearch && matchesGenre && matchesStatus;
  });

  if (sortType === "az") {
    filteredBooks.sort(function(a, b) {
      if (a.title.toLowerCase() > b.title.toLowerCase()) return 1;
      if (a.title.toLowerCase() < b.title.toLowerCase()) return -1;
      return 0;
    });
  } else if (sortType === "year") {
    filteredBooks.sort(function(a, b) {
      return Number(b.year) - Number(a.year);
    });
  } else {
    filteredBooks.sort(function(a, b) {
      return b.id - a.id;
    });
  }

  let cards = "";
  for (let i = 0; i < filteredBooks.length; i++) {
    cards += makeBookCard(filteredBooks[i]);
  }

  if (filteredBooks.length === 0) {
    cards = '<div class="empty-state"><span>⌕</span><h3>No books found.</h3><p>Try another search or filter.</p></div>';
  }

  bookList.innerHTML = cards;

  let count = document.getElementById("collection-count");
  if (count !== null) count.innerHTML = filteredBooks.length + (filteredBooks.length === 1 ? " BOOK" : " BOOKS");
  updateStatistics();
}

function displayRecentBooks() {
  let recentList = document.getElementById("recent-books");
  if (recentList === null) return;

  let recentBooks = books.slice();
  recentBooks.sort(function(a, b) {
    return b.id - a.id;
  });

  let cards = "";
  for (let i = 0; i < recentBooks.length && i < 4; i++) {
    cards += makeBookCard(recentBooks[i]);
  }

  if (cards === "") {
    cards = '<div class="empty-state"><h3>Your library is waiting.</h3><p>Add your first book to get started.</p></div>';
  }

  recentList.innerHTML = cards;
}

function addBook() {
  let title = document.getElementById("book-title").value.trim();
  let author = document.getElementById("book-author").value.trim();
  let genre = document.getElementById("book-genre").value;
  let year = document.getElementById("book-year").value.trim();
  let cover = document.getElementById("book-cover").value.trim();
  let status = document.getElementById("book-status").value;
  let message = document.getElementById("form-message");

  if (title === "" || author === "" || genre === "" || year === "") {
    message.innerHTML = "Please complete all required fields.";
    return;
  }

  if (year.length !== 4 || Number(year) < 1000 || Number(year) > 9999) {
    message.innerHTML = "Enter a valid four-digit publication year.";
    return;
  }

  if (cover !== "" && cover.indexOf("http://") !== 0 && cover.indexOf("https://") !== 0) {
    message.innerHTML = "The cover must start with http:// or https://.";
    return;
  }

  if (editingBookId !== "") {
    let selectedBook = findBook(Number(editingBookId));
    if (selectedBook !== undefined) {
      selectedBook.title = title;
      selectedBook.author = author;
      selectedBook.genre = genre;
      selectedBook.year = year;
      selectedBook.cover = cover;
      selectedBook.status = status;
    }
  } else {
    books.push({
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2, 9),
      title: title,
      author: author,
      genre: genre,
      year: year,
      cover: cover,
      status: status
    });
  }

  saveBooks(books);
  let form = document.getElementById("book-form");
  if (form !== null) form.reset();
  window.location.href = "library.html";
}

function clearBookForm() {
  let form = document.getElementById("book-form");
  if (form !== null) form.reset();
  editingBookId = "";
}

function editBook(id) {
  window.location.href = "add-book.html?id=" + id;
}

function prepareBookForm() {
  let form = document.getElementById("book-form");
  if (form === null) return;

  let selectedId = getSelectedBookId();
  if (selectedId !== "") {
    let book = findBook(selectedId);
    if (book === undefined) return;

    editingBookId = String(book.id);
    document.getElementById("form-heading").innerHTML = "Edit book details";
    document.getElementById("save-button").innerHTML = "Save changes";
    document.getElementById("book-title").value = book.title;
    document.getElementById("book-author").value = book.author;
    document.getElementById("book-genre").value = book.genre;
    document.getElementById("book-year").value = book.year;
    document.getElementById("book-cover").value = book.cover;
    document.getElementById("book-status").value = book.status;
  }
}

function changeStatus(id) {
  let selectedBook = findBook(id);
  if (selectedBook === undefined) return;

  selectedBook.status = selectedBook.status === "Available" ? "Borrowed" : "Available";
  saveBooks(books);
  displayBooks();
  displayRecentBooks();
  displayBookDetails();
}

function deleteBook(id) {
  let selectedBook = findBook(id);
  if (selectedBook === undefined) return;

  let answer = confirm("Are you sure you want to delete " + selectedBook.title + "?");
  if (answer === true) {
    books = books.filter(function(book) {
      return String(book.id) !== String(id);
    });
    saveBooks(books);
    window.location.href = "library.html";
  }
}

function displayBookDetails() {
  let details = document.getElementById("book-detail-content");
  if (details === null) return;

  let book = findBook(getSelectedBookId());
  if (book === undefined) {
    details.innerHTML = '<div class="empty-state"><h3>Book not found.</h3><p>It may have been removed.</p><a class="button primary" href="library.html">Back to library</a></div>';
    return;
  }

  let cover = book.cover !== ""
    ? '<img class="detail-cover" src="' + escapeHTML(book.cover) + '" onerror="this.outerHTML = makeFallbackCover(\'detail-cover\');" alt="Cover of ' + escapeHTML(book.title) + '">'
    : makeFallbackCover("detail-cover");

  details.innerHTML = '<div class="detail-art">' + cover + '</div><div class="detail-copy">' +
    '<span class="eyebrow">BOOK INFORMATION</span><h1>' + escapeHTML(book.title) + '</h1>' +
    '<p class="detail-author">by ' + escapeHTML(book.author) + '</p><span class="book-genre">' + escapeHTML(book.genre) + '</span>' +
    '<dl class="detail-facts"><div><dt>Publication year</dt><dd>' + escapeHTML(book.year) + '</dd></div>' +
    '<div><dt>Availability</dt><dd>' + escapeHTML(book.status) + '</dd></div></dl>' +
    '<div class="detail-actions"><a class="button primary" href="add-book.html?id=' + book.id + '">Edit book</a>' +
    '<button class="button secondary" type="button" onclick="changeStatus(' + book.id + ')">Change status</button>' +
    '<button class="button secondary delete-action" type="button" onclick="deleteBook(' + book.id + ')">Delete book</button></div></div>';

  updateStatistics();
}

function startPage() {
  loadTheme();

  let currentPage = document.body.getAttribute("data-page");
  let navLinks = document.getElementsByClassName("nav-link");

  for (let i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("data-link") === currentPage) {
      navLinks[i].classList.add("active");
    }
  }

  updateStatistics();
  displayBooks();
  displayRecentBooks();
  prepareBookForm();
  displayBookDetails();
}

startPage();

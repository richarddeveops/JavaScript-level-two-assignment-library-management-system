let books = loadBooks();
let editingBookId = "";

// Read the book ID from the address when a book is being edited or viewed.
function getSelectedBookId() {
  let pageAddress = window.location.search;
  let idPosition = pageAddress.indexOf("id=");

  if (idPosition !== -1) {
    return pageAddress.slice(idPosition + 3);
  } else {
    return "";
  }
}

// Find one book in the collection using its ID.
function findBook(id) {
  return books.find(function(book) {
    return String(book.id) === String(id);
  });
}

// Apply the saved theme and update the theme button.
function loadTheme() {
  let savedTheme = localStorage.getItem("libra-theme");
  let themeButton = document.getElementById("theme-toggle");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    if (themeButton !== null) themeButton.innerHTML = "☀ Light mode";
  } else {
    document.body.classList.remove("dark-theme");
    if (themeButton !== null) themeButton.innerHTML = "☾ Dark mode";
  }
}

// Save the selected theme so it stays the same on every page.
function changeTheme() {
  let themeButton = document.getElementById("theme-toggle");

  if (document.body.classList.contains("dark-theme")) {
    document.body.classList.remove("dark-theme");
    localStorage.setItem("libra-theme", "light");
    if (themeButton !== null) themeButton.innerHTML = "☾ Dark mode";
  } else {
    document.body.classList.add("dark-theme");
    localStorage.setItem("libra-theme", "dark");
    if (themeButton !== null) themeButton.innerHTML = "☀ Light mode";
  }
}

// Update the three library statistics.
function updateStatistics() {
  let total = document.getElementById("total-books");
  let available = document.getElementById("available-books");
  let borrowed = document.getElementById("borrowed-books");
  let availableCount = 0;
  let borrowedCount = 0;

  books.forEach(function(book) {
    if (book.status === "Available") {
      availableCount++;
    } else {
      borrowedCount++;
    }
  });

  if (total !== null) total.innerHTML = books.length;
  if (available !== null) available.innerHTML = availableCount;
  if (borrowed !== null) borrowed.innerHTML = borrowedCount;
}

// Show a designed placeholder when a book has no working cover image.
function makeFallbackCover() {
  return `
    <div class="cover-placeholder">
      <span class="fallback-brand">LIBRA</span>
      <strong>Cover unavailable</strong>
      <small>Please update this book cover</small>
    </div>
  `;
}

// Build one book card from the saved book information.
function makeBookCard(book) {
  let cover = "";

  if (book.cover !== "") {
    cover = `
      <img class="book-cover" src="${book.cover}"
        onerror="this.outerHTML = makeFallbackCover();"
        alt="Cover of ${book.title}">
    `;
  } else {
    cover = makeFallbackCover();
  }

  let statusClass = "";
  let nextStatus = "";

  if (book.status === "Available") {
    statusClass = "available";
    nextStatus = "Mark borrowed";
  } else {
    statusClass = "borrowed";
    nextStatus = "Mark available";
  }

  return `
    <article class="book-card">
      <a class="book-cover-link" href="book-details.html?id=${book.id}">
        <div class="cover-area">${cover}</div>
      </a>
      <div class="book-details">
        <span class="book-genre">${book.genre}</span>
        <h3><a href="book-details.html?id=${book.id}">${book.title}</a></h3>
        <p class="book-author">by ${book.author}</p>
        <div class="book-meta"><span>Published</span><strong>${book.year}</strong></div>
        <div class="book-card-bottom">
          <span class="status ${statusClass}">${book.status}</span>
        </div>
        <div class="book-actions">
          <button type="button" onclick="changeStatus('${book.id}')">${nextStatus}</button>
          <button type="button" onclick="editBook('${book.id}')">Edit</button>
          <button class="delete-action" type="button" onclick="deleteBook('${book.id}')">Delete</button>
        </div>
      </div>
    </article>
  `;
}

// Search, filter, sort and display all books on the collection page.
function displayBooks() {
  let bookList = document.getElementById("book-list");

  if (bookList !== null) {
    let searchInput = document.getElementById("book-search");
    let genreFilter = document.getElementById("genre-filter");
    let statusFilter = document.getElementById("status-filter");
    let sortSelect = document.getElementById("sort-books");

    let searchText = searchInput.value.toLowerCase().trim();
    let selectedGenre = genreFilter.value;
    let selectedStatus = statusFilter.value;
    let sortType = sortSelect.value;

    let filteredBooks = books.filter(function(book) {
      let titleMatches = book.title.toLowerCase().indexOf(searchText) !== -1;
      let authorMatches = book.author.toLowerCase().indexOf(searchText) !== -1;
      let genreMatches = selectedGenre === "All" || book.genre === selectedGenre;
      let statusMatches = selectedStatus === "All" || book.status === selectedStatus;

      return (titleMatches || authorMatches) && genreMatches && statusMatches;
    });

    if (sortType === "az") {
      filteredBooks.sort(function(a, b) {
        if (a.title.toLowerCase() > b.title.toLowerCase()) return 1;
        else if (a.title.toLowerCase() < b.title.toLowerCase()) return -1;
        else return 0;
      });
    } else if (sortType === "year") {
      filteredBooks.sort(function(a, b) {
        return Number(b.year) - Number(a.year);
      });
    } else {
      filteredBooks.reverse();
    }

    let cards = "";

    filteredBooks.forEach(function(book) {
      cards += makeBookCard(book);
    });

    if (filteredBooks.length === 0) {
      cards = `
        <div class="empty-state">
          <span>⌕</span>
          <h3>No books found.</h3>
          <p>Try another search or filter.</p>
        </div>
      `;
    }

    bookList.innerHTML = cards;

    let count = document.getElementById("collection-count");
    if (count !== null) {
      count.innerHTML = filteredBooks.length + (filteredBooks.length === 1 ? " BOOK" : " BOOKS");
    }

    updateStatistics();
  }
}

// Display the four newest books on the overview page.
function displayRecentBooks() {
  let recentList = document.getElementById("recent-books");

  if (recentList !== null) {
    let recentBooks = books.slice();
    recentBooks.reverse();

    let cards = "";
    let bookNumber = 0;

    recentBooks.forEach(function(book) {
      if (bookNumber < 4) {
        cards += makeBookCard(book);
        bookNumber++;
      }
    });

    if (cards === "") {
      cards = `
        <div class="empty-state">
          <h3>Your library is waiting.</h3>
          <p>Add your first book to get started.</p>
        </div>
      `;
    }

    recentList.innerHTML = cards;
  }
}

// Validate the form, then add a new book or update an existing one.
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
  } else if (year.length !== 4 || Number(year) < 1000 || Number(year) > 9999) {
    message.innerHTML = "Enter a valid four-digit publication year.";
  } else if (cover !== "" && cover.indexOf("http://") !== 0 && cover.indexOf("https://") !== 0) {
    message.innerHTML = "The cover must start with http:// or https://.";
  } else {
    message.innerHTML = "";

    if (editingBookId !== "") {
      let selectedBook = findBook(editingBookId);

      if (selectedBook !== undefined) {
        selectedBook.title = title;
        selectedBook.author = author;
        selectedBook.genre = genre;
        selectedBook.year = year;
        selectedBook.cover = cover;
        selectedBook.status = status;
      }
    } else {
      let newBook = {
        id: Date.now(),
        title: title,
        author: author,
        genre: genre,
        year: year,
        cover: cover,
        status: status
      };

      books.push(newBook);
    }

    saveBooks(books);
    document.getElementById("book-form").reset();
    window.location.href = "library.html";
  }
}

// Clear the form and leave edit mode.
function clearBookForm() {
  document.getElementById("book-form").reset();
  editingBookId = "";
  document.getElementById("form-heading").innerHTML = "Add a new book";
  document.getElementById("save-button").innerHTML = "＋ Add book";
  document.getElementById("form-message").innerHTML = "";
}

// Open the form with the selected book ID.
function editBook(id) {
  window.location.href = "add-book.html?id=" + id;
}

// Fill the form when an existing book is being edited.
function prepareBookForm() {
  let form = document.getElementById("book-form");

  if (form !== null) {
    let selectedId = getSelectedBookId();

    if (selectedId !== "") {
      let book = findBook(selectedId);

      if (book !== undefined) {
        editingBookId = String(book.id);
        document.getElementById("form-heading").innerHTML = "Edit book details";
        document.getElementById("save-button").innerHTML = "Save changes";
        document.getElementById("book-title").value = book.title;
        document.getElementById("book-author").value = book.author;
        document.getElementById("book-genre").value = book.genre;
        document.getElementById("book-year").value = book.year;
        document.getElementById("book-cover").value = book.cover;
        document.getElementById("book-status").value = book.status;
      } else {
        document.getElementById("form-message").innerHTML = "This book could not be found.";
      }
    }
  }
}

// Switch a book between Available and Borrowed.
function changeStatus(id) {
  let selectedBook = findBook(id);

  if (selectedBook !== undefined) {
    if (selectedBook.status === "Available") {
      selectedBook.status = "Borrowed";
    } else {
      selectedBook.status = "Available";
    }

    saveBooks(books);
    displayBooks();
    displayRecentBooks();
    displayBookDetails();
  }
}

// Ask before deleting a book from the collection.
function deleteBook(id) {
  let selectedBook = findBook(id);

  if (selectedBook !== undefined) {
    let answer = confirm("Are you sure you want to delete " + selectedBook.title + "?");

    if (answer === true) {
      books = books.filter(function(book) {
        return String(book.id) !== String(id);
      });

      saveBooks(books);
      window.location.href = "library.html";
    }
  }
}

// Display the information for the selected book.
function displayBookDetails() {
  let details = document.getElementById("book-detail-content");

  if (details !== null) {
    let book = findBook(getSelectedBookId());

    if (book !== undefined) {
      let cover = "";

      if (book.cover !== "") {
        cover = `
          <img class="detail-cover" src="${book.cover}"
            onerror="this.outerHTML = makeFallbackCover();"
            alt="Cover of ${book.title}">
        `;
      } else {
        cover = makeFallbackCover();
      }

      let statusClass = book.status === "Available" ? "available" : "borrowed";

      details.innerHTML = `
        <div class="detail-art">${cover}</div>
        <div class="detail-copy">
          <span class="eyebrow">BOOK INFORMATION</span>
          <h1>${book.title}</h1>
          <p class="detail-author">by ${book.author}</p>
          <span class="book-genre">${book.genre}</span>
          <dl class="detail-facts">
            <div><dt>Publication year</dt><dd>${book.year}</dd></div>
            <div><dt>Availability</dt><dd><span class="status ${statusClass}">${book.status}</span></dd></div>
          </dl>
          <div class="detail-actions">
            <a class="button primary" href="add-book.html?id=${book.id}">Edit book</a>
            <button class="button secondary" type="button" onclick="changeStatus('${book.id}')">Change status</button>
            <button class="button secondary delete-action" type="button" onclick="deleteBook('${book.id}')">Delete book</button>
          </div>
        </div>
      `;

      updateStatistics();
    } else {
      details.innerHTML = `
        <div class="empty-state">
          <h3>Book not found.</h3>
          <p>It may have been removed from your collection.</p>
          <a class="button primary" href="library.html">Back to library</a>
        </div>
      `;
    }
  }
}

// Work out which page is open by checking its unique page container.
function startPage() {
  loadTheme();

  let currentPage = "";

  if (document.getElementById("recent-books") !== null) {
    currentPage = "overview";
  } else if (document.getElementById("book-list") !== null) {
    currentPage = "collection";
  } else if (document.getElementById("book-form") !== null) {
    currentPage = "add";
  } else if (document.getElementById("book-detail-content") !== null) {
    currentPage = "collection";
  } else if (document.getElementById("settings-content") !== null) {
    currentPage = "settings";
  }

  let navLinks = document.getElementsByClassName("nav-link");

  for (let i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("data-page") === currentPage) {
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

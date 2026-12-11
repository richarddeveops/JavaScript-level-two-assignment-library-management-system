let books = loadBooks();
let editingBookId = "";

function getBookId() {
  let newId = Date.now();
  let idExists = true;

  while (idExists) {
    idExists = false;

    for (let i = 0; i < books.length; i++) {
      if (books[i].id === newId) {
        newId = newId + 1;
        idExists = true;
        break;
      }
    }
  }

  return newId;
}

function escapeHTML(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function addBook() {
  let title = document.getElementById("book-title").value.trim();
  let author = document.getElementById("book-author").value.trim();
  let genre = document.getElementById("book-genre").value;
  let year = document.getElementById("book-year").value;
  let cover = document.getElementById("book-cover").value.trim();
  let status = document.getElementById("book-status").value;
  let message = document.getElementById("form-message");

  if (title === "" || author === "" || genre === "" || year === "") {
    message.innerHTML = "Please complete all required fields.";
    return;
  }

  if (!/^\d{4}$/.test(year) || Number(year) < 1000) {
    message.innerHTML = "Enter a valid four-digit publication year.";
    return;
  }

  if (cover !== "" && !/^https?:\/\//i.test(cover)) {
    message.innerHTML = "The cover must be a valid HTTP or HTTPS image URL.";
    return;
  }

  if (editingBookId !== "") {
    for (let i = 0; i < books.length; i++) {
      if (books[i].id === Number(editingBookId)) {
        books[i].title = title;
        books[i].author = author;
        books[i].genre = genre;
        books[i].year = year;
        books[i].cover = cover;
        books[i].status = status;
        break;
      }
    }
    message.innerHTML = "Book details updated successfully.";
  } else {
    let newBook = {
      id: getBookId(),
      title: title,
      author: author,
      genre: genre,
      year: year,
      cover: cover,
      status: status
    };

    books.push(newBook);
    message.innerHTML = "Book added successfully.";
  }

  saveBooks(books);
  clearBookForm();
  displayBooks();
}

function clearBookForm() {
  document.getElementById("book-form").reset();
  document.getElementById("book-id").value = "";
  document.getElementById("form-heading").innerHTML = "Add a new book";
  document.getElementById("save-button").innerHTML = "＋ Add book";
  editingBookId = "";
}

function editBook(id) {
  let selectedBook = books.find(function(book) {
    return book.id === id;
  });

  if (selectedBook === undefined) {
    return;
  }

  editingBookId = selectedBook.id;
  document.getElementById("book-id").value = selectedBook.id;
  document.getElementById("book-title").value = selectedBook.title;
  document.getElementById("book-author").value = selectedBook.author;
  document.getElementById("book-genre").value = selectedBook.genre;
  document.getElementById("book-year").value = selectedBook.year;
  document.getElementById("book-cover").value = selectedBook.cover;
  document.getElementById("book-status").value = selectedBook.status;
  document.getElementById("form-heading").innerHTML = "Edit book details";
  document.getElementById("save-button").innerHTML = "Save changes";
  document.getElementById("form-message").innerHTML = "Update the details and save your changes.";
  document.getElementById("book-title").focus();
}

function changeStatus(id) {
  let selectedBook = books.find(function(book) {
    return book.id === id;
  });

  if (selectedBook === undefined) {
    return;
  }

  if (selectedBook.status === "Available") {
    selectedBook.status = "Borrowed";
  } else {
    selectedBook.status = "Available";
  }

  saveBooks(books);
  displayBooks();
}

function deleteBook(id) {
  let selectedBook = books.find(function(book) {
    return book.id === id;
  });

  if (selectedBook === undefined) {
    return;
  }

  let answer = confirm("Are you sure you want to delete " + selectedBook.title + "?");

  if (answer === true) {
    books = books.filter(function(book) {
      return book.id !== id;
    });

    saveBooks(books);
    displayBooks();
  }
}

function displayBooks() {
  let bookList = document.getElementById("book-list");
  let searchText = document.getElementById("book-search").value.toLowerCase().trim();
  let selectedGenre = document.getElementById("genre-filter").value;
  let selectedStatus = document.getElementById("status-filter").value;
  let sortType = document.getElementById("sort-books").value;

  let filteredBooks = books.filter(function(book) {
    let titleMatch = book.title.toLowerCase().indexOf(searchText) !== -1;
    let authorMatch = book.author.toLowerCase().indexOf(searchText) !== -1;
    let matchesSearch = titleMatch || authorMatch;
    let matchesGenre = selectedGenre === "All" || book.genre === selectedGenre;
    let matchesStatus = selectedStatus === "All" || book.status === selectedStatus;

    return matchesSearch && matchesGenre && matchesStatus;
  });

  if (sortType === "az") {
    filteredBooks.sort(function(a, b) {
      let firstTitle = a.title.toLowerCase();
      let secondTitle = b.title.toLowerCase();

      if (firstTitle < secondTitle) {
        return -1;
      }

      if (firstTitle > secondTitle) {
        return 1;
      }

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

  let bookCards = "";

  for (let i = 0; i < filteredBooks.length; i++) {
    let book = filteredBooks[i];
    let coverHTML = "";

    if (book.cover !== "") {
      coverHTML = '<img class="book-cover" src="' + escapeHTML(book.cover) + '" alt="Cover of ' + escapeHTML(book.title) + '">';
    } else {
      coverHTML = '<div class="cover-placeholder"><span>LIBRA</span><strong>' + escapeHTML(book.title) + '</strong><small>' + escapeHTML(book.author) + '</small></div>';
    }

    let statusClass = book.status === "Available" ? "available" : "borrowed";
    let nextStatus = book.status === "Available" ? "Mark as borrowed" : "Mark as available";

    bookCards = bookCards +
      '<article class="book-card">' +
        '<div class="cover-area">' + coverHTML + '</div>' +
        '<div class="book-details">' +
          '<span class="book-genre">' + escapeHTML(book.genre) + '</span>' +
          '<h3>' + escapeHTML(book.title) + '</h3>' +
          '<p class="book-author">by ' + escapeHTML(book.author) + '</p>' +
          '<div class="book-meta"><span>Published</span><strong>' + escapeHTML(book.year) + '</strong></div>' +
          '<div class="book-card-bottom"><span class="status ' + statusClass + '">' + escapeHTML(book.status) + '</span></div>' +
          '<div class="book-actions">' +
            '<button type="button" onclick="changeStatus(' + book.id + ')">' + nextStatus + '</button>' +
            '<button type="button" onclick="editBook(' + book.id + ')">Edit</button>' +
            '<button class="delete-action" type="button" onclick="deleteBook(' + book.id + ')">Delete</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  if (filteredBooks.length === 0) {
    if (books.length === 0) {
      bookCards = '<div class="empty-state"><span>＋</span><h3>Your library is waiting.</h3><p>Add your first book using the form.</p></div>';
    } else {
      bookCards = '<div class="empty-state"><span>⌕</span><h3>No books found.</h3><p>Try another search term or change your filters.</p></div>';
    }
  }

  bookList.innerHTML = bookCards;
  document.getElementById("collection-count").innerHTML = filteredBooks.length + (filteredBooks.length === 1 ? " BOOK" : " BOOKS");

  let availableCount = 0;
  let borrowedCount = 0;

  for (let i = 0; i < books.length; i++) {
    if (books[i].status === "Available") {
      availableCount++;
    } else if (books[i].status === "Borrowed") {
      borrowedCount++;
    }
  }

  document.getElementById("total-books").innerHTML = books.length;
  document.getElementById("available-books").innerHTML = availableCount;
  document.getElementById("borrowed-books").innerHTML = borrowedCount;
}

displayBooks();
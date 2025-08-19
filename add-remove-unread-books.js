let container = document.getElementById("books-container");
let books = [];

function displayBooks() {
  container.innerHTML = "";

  books.forEach((book, index) => {
    const bookDiv = document.createElement("div");
    bookDiv.className = "book";
    let isRead = book.isRead ? "read" : "un-read";
    let buttonText = book.isRead ? "read" : "not read";

    bookDiv.innerHTML = `
      <h3 class="book-title">${book.title}</h3>
      <h4 class="book-author">${book.author}</h4>
      <h4 class="book-pages-number">${book.pages} pages</h4>
      <button class="read-flag-btn ${isRead}" data-index="${index}">${buttonText}</button>
      <button class="remove-btn" data-index="${index}">remove</button>
    `;

    container.appendChild(bookDiv);
  });

  let unreadBtns = document.getElementsByClassName("read-flag-btn");
  Array.from(unreadBtns).forEach((el) => {
    el.addEventListener("click", (event) => {
      const index = parseInt(event.target.dataset.index);
      books[index].isRead = !books[index].isRead;
      displayBooks();
    });
  });

  let removeBtns = document.getElementsByClassName("remove-btn");
  Array.from(removeBtns).forEach((el) => {
    el.addEventListener("click", (event) => {
      const index = parseInt(event.target.dataset.index);
      books.splice(index, 1);
      displayBooks();
    });
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = form.elements["book-title"].value;
  const author = form.elements["book-author"].value;
  const pages = parseInt(form.elements["book-pages-number"].value);
  const book = {
    title: title.trim(),
    author: author.trim(),
    pages: pages,
    isRead: false,
  };

  books.push(book);
  form.reset();
  closeOverlay();
  displayBooks();
});

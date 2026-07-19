const myLibrary = [];

function Book(title, author, pageCount, haveRead) {
  this.id = crypto.randomUUID();
  this.author = author;
  this.pageCount = pageCount;
  this.haveRead = haveRead;
}

function addBookToLibrary(title, author, pageCount, haveRead){
  const book = new Book(title, author, pageCount, haveRead);
  myLibrary.push(book);
}

addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 300, true);
addBookToLibrary('Lord of the Flies', 'William Golding', 224, true);

myLibrary.forEach((book) => console.log(book));
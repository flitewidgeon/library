const myLibrary = [];
const table = document.querySelector('table');

function Book(title, author, pageCount, haveRead) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pageCount = pageCount;
  this.haveRead = haveRead;
}

function addBookToLibrary(title, author, pageCount, haveRead){
  const book = new Book(title, author, pageCount, haveRead);
  myLibrary.push(book);
}


function displayBook(book){
  const tableRow = document.createElement('tr');
  for (key in book){
    if (key != 'id'){
      let value = book[key];
      let text = document.createTextNode(value);
      let dataCell = document.createElement('td');
      dataCell.appendChild(text);
      tableRow.appendChild(dataCell);
    }
}
  table.appendChild(tableRow);
}


addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 300, true);
addBookToLibrary('Lord of the Flies', 'William Golding', 224, true);


myLibrary.forEach((book) => displayBook(book));
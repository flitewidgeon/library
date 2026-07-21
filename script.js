const myLibrary = [];
const table = document.querySelector('table');
const dialog = document.querySelector('dialog');

const newBtn = document.querySelector('#new');
const closeBtn = document.querySelector('#close');
const submitBtn = document.querySelector('#submit');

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
  return book;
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


newBtn.addEventListener('click', () => dialog.showModal());
closeBtn.addEventListener('click', () => dialog.close());

submitBtn.addEventListener('click', (event) =>{
  event.preventDefault();
  const form = document.querySelector('form');
  const title = document.querySelector('#title').value;
  const author = document.querySelector('#author').value;
  const pageCount = document.querySelector('#page-count').value;
  const haveRead = document.querySelector('#have-read').checked? 'Y' : 'N';
  const newBook = addBookToLibrary(title, author, pageCount, haveRead);
  displayBook(newBook);
  form.reset();
});

// addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 300, 'Y');
// addBookToLibrary('Lord of the Flies', 'William Golding', 224, 'Y');

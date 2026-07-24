const myLibrary = [];
const tbody = document.querySelector('tbody');
const dialog = document.querySelector('dialog');

const newBtn = document.querySelector('#new-button');
const closeBtn = document.querySelector('#close');
const submitBtn = document.querySelector('#submit');

function Book(title, author, pageCount, haveRead) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pageCount = pageCount;
  this.haveRead = haveRead;
}

// Add a function to the Book prototype to toggle the book's read status
Book.prototype.toggleRead = function(){
  this.haveRead = this.haveRead == 'Y'? 'N' : 'Y';
};

function addBookToLibrary(title, author, pageCount, haveRead){
  const book = new Book(title, author, pageCount, haveRead);
  myLibrary.push(book);
  return book;
}

// Helper methods to create buttons and add them to the DOM
function  createButton(buttonName, bookID){
    const button = document.createElement('button');
    button.textContent = buttonName;
    button.setAttribute('data-id', bookID);
    return button;
}

function addButtonToDOM(button, tableRow){
  cell = document.createElement('td');
  cell.appendChild(button);
  tableRow.appendChild(cell);
}

function displayBook(book){
  const tableRow = document.createElement('tr');
  for (key in book){
    if (key != 'id' && key != 'toggleRead'){
      let value = book[key];
      let text = document.createTextNode(value);
      let dataCell = document.createElement('td');
      dataCell.appendChild(text);
      if (key == 'haveRead'){
        dataCell.setAttribute('data-id', book.id);
      }
      tableRow.appendChild(dataCell);
    }
}
  
// Delete and Edit Read Buttons for each entry in the library table
  const deleteButton = createButton('Delete', book.id);
  const haveRead = book.haveRead? 'Read' : 'Not Read';
  const haveReadButton = createButton(haveRead, book.id);

  deleteButton.addEventListener('click', () => {
    // get the book index 
    const index = myLibrary.findIndex(book => book.id == deleteButton.getAttribute('data-id'));
    // remove the book from the library array and the dom
    myLibrary.splice(index, 1);
    tbody.removeChild(tableRow);
  })

  haveReadButton.addEventListener('click', () => {
    // update the book object in the library array
    const index = myLibrary.findIndex(book => book.id == haveReadButton.getAttribute('data-id'));
    myLibrary[index].toggleRead();

    // get the table cell with description of have read as Y or N and update
    haveReadCell = document.querySelector(`td[data-id = "${book.id}"]`);
    haveReadCell.textContent = myLibrary[index].haveRead;
    // update the button text Content
    haveReadButton.textContent = haveReadButton.textContent == 'Read'? 'Not Read' : 'Read';
  });

  addButtonToDOM(deleteButton, tableRow);
  addButtonToDOM(haveReadButton, tableRow);

  tbody.appendChild(tableRow);
}

// Dialog manager
newBtn.addEventListener('click', () => dialog.showModal());
closeBtn.addEventListener('click', () => dialog.close());

// Form submit to add new book to the library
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

// A couple of books already in the library and on display
addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 300, 'Y');
addBookToLibrary('Lord of the Flies', 'William Golding', 224, 'Y');

myLibrary.forEach((book) => displayBook(book));

// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title,author,isbn,isAvailable){
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isAvailable = true;
    }
}
class Library {
    #books;
    #checkedOut;
    constructor(name,book,checkedOut){
        this.name = name;
        this.#books = [];
        this.#checkedOut = [];
    }
    get books(){
        return this.#books;
    }
    get checkedOut(){
        return this.#checkedOut;
    }
    addBook(book){
        this.#books.push(book);
    }
    checkoutBook(title){
        for(let i = 0; i<this.#books.length;i++){
            if(this.#books[i].title === title){
                const book = this.#books.splice(i,1)[0];
                book.isAvailable = false;
                this.#checkedOut.push(book);
                return true;
            }
        }
        return false;
    }
    returnBook(title){
        for(let i = 0; i<this.#checkedOut.length;i++){
            if(this.#checkedOut[i].title === title){
                const book = this.#checkedOut.splice(i,1)[0];
                book.isAvailable = true;
                this.#books.push(book);
                return true;
            }
        }
        return false;
    }
}
const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", "978-0743273565");
const book2 = new Book("To Kill a Mockingbird", "Harper Lee", "978-0061120084");
const book3 = new Book("1984", "George Orwell", "978-0451524935");

const library = new Library("City Library");
console.log(library); // Library { name: "City Library" }

// 1. Adding books to the library
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

// OR if you use the get syntax:
console.log(library.books);
/*
[
  Book { title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0743273565", isAvailable: true },
  Book { title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0061120084", isAvailable: true },
  Book { title: "1984", author: "George Orwell", isbn: "978-0451524935", isAvailable: true }
]
*/

// 2. Checking out a book
console.log(library.checkoutBook("The Great Gatsby")); // true
console.log(library.checkoutBook("Unknown Book")); // false (not in library)

console.log(book1.isAvailable); // false
console.log(library.books.length); // 2
console.log(library.checkedOut.length); // 1

// 3. Returning a book
console.log(library.returnBook("The Great Gatsby")); // true
console.log(book1.isAvailable); // true
console.log(library.books.length); // 3
console.log(library.checkedOut.length); // 0
module.exports = { Book, Library };

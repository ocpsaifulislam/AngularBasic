import { Injectable } from '@angular/core';
import { Book, Issue, Member } from '../models';

@Injectable({
  providedIn: 'root'
})
export class LibraryService {
  // 1. Mock Data: 10 Books
  private books: Book[] = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '9780743273565', genre: 'Fiction', publicationDate: '1925-04-10', totalCopies: 5, availableCopies: 3 },
    { id: 2, title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '9780553380163', genre: 'Science', publicationDate: '1988-04-01', totalCopies: 3, availableCopies: 2 },
    { id: 3, title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '9780062316097', genre: 'History', publicationDate: '2011-01-01', totalCopies: 8, availableCopies: 8 },
    { id: 4, title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '9780547928227', genre: 'Fiction', publicationDate: '1937-09-21', totalCopies: 10, availableCopies: 9 },
    { id: 5, title: 'Educated', author: 'Tara Westover', isbn: '9780399590504', genre: 'Biography', publicationDate: '2018-02-20', totalCopies: 4, availableCopies: 4 },
    { id: 6, title: 'Astrophysics for People in a Hurry', author: 'Neil deGrasse Tyson', isbn: '9780393609394', genre: 'Science', publicationDate: '2017-05-02', totalCopies: 6, availableCopies: 5 },
    { id: 7, title: 'The 7 Habits of Highly Effective People', author: 'Stephen Covey', isbn: '9781451639612', genre: 'Non-Fiction', publicationDate: '1989-08-15', totalCopies: 7, availableCopies: 7 },
    { id: 8, title: 'Long Walk to Freedom', author: 'Nelson Mandela', isbn: '9780316548182', genre: 'Biography', publicationDate: '1994-12-01', totalCopies: 2, availableCopies: 2 },
    { id: 9, title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', isbn: '9780374275631', genre: 'Non-Fiction', publicationDate: '2011-10-25', totalCopies: 5, availableCopies: 4 },
    { id: 10, title: '1984', author: 'George Orwell', isbn: '9780451524935', genre: 'Fiction', publicationDate: '1949-06-08', totalCopies: 12, availableCopies: 11 }
  ];

  // 2. Mock Data: Members
  private members: Member[] = [
    { id: 101, name: 'Md Saiful Islam', email: 'saiful@example.com', membershipType: 'Premium' },
    { id: 102, name: 'John Doe', email: 'john@example.com', membershipType: 'Basic' },
    { id: 103, name: 'Jane Smith', email: 'jane@example.com', membershipType: 'Premium' }
  ];

  // 3. Mock Data: 12 Issue Records
  private issues: Issue[] = [
    { id: 1, bookId: 1, memberId: 101, issueDate: '2024-01-10', dueDate: '2024-01-24', status: 'Issued' },
    { id: 2, bookId: 2, memberId: 102, issueDate: '2024-01-15', dueDate: '2024-01-29', status: 'Returned', returnDate: '2024-01-28' },
    { id: 3, bookId: 4, memberId: 103, issueDate: '2024-02-05', dueDate: '2024-02-19', status: 'Issued' },
    { id: 4, bookId: 10, memberId: 101, issueDate: '2024-02-12', dueDate: '2024-02-26', status: 'Issued' },
    { id: 5, bookId: 6, memberId: 102, issueDate: '2024-03-01', dueDate: '2024-03-15', status: 'Issued' },
    { id: 6, bookId: 1, memberId: 103, issueDate: '2024-03-10', dueDate: '2024-03-24', status: 'Issued' },
    { id: 7, bookId: 2, memberId: 101, issueDate: '2024-04-05', dueDate: '2024-04-19', status: 'Returned', returnDate: '2024-04-18' },
    { id: 8, bookId: 9, memberId: 102, issueDate: '2024-04-12', dueDate: '2024-04-26', status: 'Issued' },
    { id: 9, bookId: 3, memberId: 103, issueDate: '2024-05-01', dueDate: '2024-05-15', status: 'Returned', returnDate: '2024-05-10' },
    { id: 10, bookId: 5, memberId: 101, issueDate: '2024-05-05', dueDate: '2024-05-19', status: 'Returned', returnDate: '2024-05-18' },
    { id: 11, bookId: 7, memberId: 102, issueDate: '2024-05-20', dueDate: '2024-06-03', status: 'Returned', returnDate: '2024-06-01' },
    { id: 12, bookId: 8, memberId: 103, issueDate: '2024-06-01', dueDate: '2024-06-15', status: 'Returned', returnDate: '2024-06-10' }
  ];

  constructor() {}

  // --- CRUD METHODS ---
  getBooks(): Book[] { return [...this.books]; }
  
  addBook(book: Book) {
    book.id = this.books.length + 1;
    this.books.push(book);
  }

  updateBook(updatedBook: Book) {
    const index = this.books.findIndex(b => b.id === updatedBook.id);
    if (index !== -1) this.books[index] = updatedBook;
  }

  deleteBook(id: number) {
    this.books = this.books.filter(b => b.id !== id);
  }

  // --- ISSUE / RETURN LOGIC ---
  getMembers(): Member[] { return [...this.members]; }
  
  getIssues(): Issue[] { return [...this.issues]; }

  issueBook(issue: Issue): boolean {
    const book = this.books.find(b => b.id === issue.bookId);
    if (book && book.availableCopies > 0) {
      book.availableCopies--; // Decrement in-memory
      issue.id = this.issues.length + 1;
      this.issues.push(issue);
      return true;
    }
    return false;
  }

  returnBook(issueId: number) {
    const issue = this.issues.find(i => i.id === issueId);
    if (issue && issue.status === 'Issued') {
      const book = this.books.find(b => b.id === issue.bookId);
      if (book) book.availableCopies++; // Increment in-memory
      
      issue.status = 'Returned';
      issue.returnDate = new Date().toISOString().split('T')[0];
    }
  }
}
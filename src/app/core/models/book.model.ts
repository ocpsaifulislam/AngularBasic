export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  genre: 'Fiction' | 'Non-Fiction' | 'Science' | 'History' | 'Biography'; // Strict types for dropdowns
  publicationDate: string; // Used with Date Picker
  totalCopies: number;
  availableCopies: number;
}
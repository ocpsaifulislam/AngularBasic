export interface Issue {
  id: number;
  bookId: number;    // Links to Book.id
  memberId: number;  // Links to Member.id
  issueDate: string;
  dueDate: string;
  returnDate?: string; // Optional until the book is returned
  status: 'Issued' | 'Returned';
}
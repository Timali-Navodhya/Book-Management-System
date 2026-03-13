import { Component, OnInit } from '@angular/core';
import { BookService } from './services/book.service';
import { Book } from './models/book.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  books: Book[] = [];
  isFormVisible = false;
  isEditing = false;
  isLoading = false;
  notification = { message: '', type: '' };

  currentBook: Partial<Book> = this.getEmptyBook();

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  getEmptyBook(): Partial<Book> {
    return { title: '', author: '', isbn: '', publicationDate: '' };
  }

  loadBooks(): void {
    this.isLoading = true;
    this.bookService.getBooks().subscribe({
      next: (books) => {
        this.books = books;
        this.isLoading = false;
      },
      error: (err) => {
        this.showNotification('Failed to load books. Make sure the backend is running.', 'error');
        this.isLoading = false;
      }
    });
  }

  openAddForm(): void {
    this.isEditing = false;
    this.currentBook = this.getEmptyBook();
    this.isFormVisible = true;
  }

  openEditForm(book: Book): void {
    this.isEditing = true;
    // Format date for input[type=date]
    this.currentBook = {
      ...book,
      publicationDate: book.publicationDate.substring(0, 10)
    };
    this.isFormVisible = true;
  }

  closeForm(): void {
    this.isFormVisible = false;
    this.currentBook = this.getEmptyBook();
  }

  saveBook(): void {
    if (!this.currentBook.title || !this.currentBook.author) {
      this.showNotification('Title and Author are required.', 'error');
      return;
    }

    if (this.isEditing && this.currentBook.id) {
      this.bookService.updateBook(this.currentBook.id, this.currentBook as Book).subscribe({
        next: () => {
          this.loadBooks();
          this.closeForm();
          this.showNotification('Book updated successfully!', 'success');
        },
        error: () => this.showNotification('Failed to update book.', 'error')
      });
    } else {
      this.bookService.createBook(this.currentBook as Omit<Book, 'id'>).subscribe({
        next: () => {
          this.loadBooks();
          this.closeForm();
          this.showNotification('Book added successfully!', 'success');
        },
        error: () => this.showNotification('Failed to add book.', 'error')
      });
    }
  }

  deleteBook(id: number, title: string): void {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      this.bookService.deleteBook(id).subscribe({
        next: () => {
          this.books = this.books.filter(b => b.id !== id);
          this.showNotification('Book deleted successfully!', 'success');
        },
        error: () => this.showNotification('Failed to delete book.', 'error')
      });
    }
  }

  showNotification(message: string, type: string): void {
    this.notification = { message, type };
    setTimeout(() => this.notification = { message: '', type: '' }, 3500);
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '—';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}

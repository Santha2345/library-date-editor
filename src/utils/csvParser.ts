import Papa from 'papaparse';
import { Book } from '../types/book';

export const parseCSV = (file: File): Promise<Book[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => {
        try {
          const books: Book[] = results.data.map((row: any, index: number) => ({
            id: `book-${index}-${Date.now()}`,
            title: String(row.Title || row.title || ''),
            author: String(row.Author || row.author || ''),
            genre: String(row.Genre || row.genre || ''),
            publishedYear: Number(row.PublishedYear || row.publishedYear || row.publishedyear || 0),
            isbn: String(row.ISBN || row.isbn || ''),
          }));
          resolve(books);
        } catch (error) {
          reject(error);
        }
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};

export const exportToCSV = (books: Book[]): string => {
  const csvData = books.map(book => ({
    Title: book.title,
    Author: book.author,
    Genre: book.genre,
    PublishedYear: book.publishedYear,
    ISBN: book.isbn,
  }));
  
  return Papa.unparse(csvData);
};

export const downloadCSV = (csvContent: string, filename: string = 'books_export.csv') => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
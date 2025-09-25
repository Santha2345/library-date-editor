export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  isbn: string;
}

export interface EditedBook extends Book {
  isEdited?: boolean;
  editedFields?: Set<keyof Book>;
  originalData?: Book;
}

export interface FilterConfig {
  title?: string;
  author?: string;
  genre?: string;
  publishedYearMin?: number;
  publishedYearMax?: number;
  isbn?: string;
}
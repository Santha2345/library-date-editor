import { faker } from '@faker-js/faker';
import { Book } from '../types/book';

const genres = [
  'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery',
  'Thriller', 'Romance', 'Horror', 'Biography', 'History',
  'Science', 'Self-Help', 'Poetry', 'Drama', 'Adventure',
  'Children', 'Young Adult', 'Philosophy', 'Religion', 'Art'
];

export const generateFakeBooks = (count: number = 10000): Book[] => {
  const books: Book[] = [];
  
  for (let i = 0; i < count; i++) {
    books.push({
      id: faker.string.uuid(),
      title: faker.lorem.sentence({ min: 1, max: 5 }).replace('.', ''),
      author: faker.person.fullName(),
      genre: faker.helpers.arrayElement(genres),
      publishedYear: faker.number.int({ min: 1800, max: 2024 }),
      isbn: faker.string.numeric(13)
    });
  }
  
  return books;
};
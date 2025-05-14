const books = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
  { title: '1984', author: 'George Orwell' }
];

const resolvers = {
  Query: {
    books: () => books
  }
};

module.exports = resolvers;
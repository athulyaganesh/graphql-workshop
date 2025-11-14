const { ApolloServer, gql } = require("apollo-server");
const { books } = require("./data");

// Schema definition
const typeDefs = gql`
  type Book {
    id: ID!
    title: String!
    author: String!
    publishedYear: Int!
  }

  type Query {
    books: [Book]
  }

  type Mutation {
    addBook(title: String!, author: String!, publishedYear: Int!): Book
  }
`;

// Resolvers
const resolvers = {
  Query: {
    books: () => books,
  },
  Mutation: {
    addBook: (_, { title, author, publishedYear }) => {
      const newBook = { id: String(books.length + 1), title, author, publishedYear };
      books.push(newBook);
      return newBook;
    },
  },
};

// Create server
const server = new ApolloServer({ typeDefs, resolvers });

// Start server
server.listen().then(({ url }) => {
  console.log(`Server ready at ${url}`);
});

// GraphQL schema and resolvers for Books backed by Sequelize
import Book from './models/Book.js';

export const typeDefs = `#graphql
  type Book {
    id: ID!
    title: String!
    author: String!
    genre: String
    year: Int
  }

  type Query {
    books: [Book!]!
    book(id: ID!): Book
  }

  type Mutation {
    addBook(title: String!, author: String!, genre: String, year: Int): Book!
    updateBook(id: ID!, title: String, author: String, genre: String, year: Int): Book
    deleteBook(id: ID!): Boolean!
  }
`;

export const resolvers = {
  Query: {
    books: async () => {
      const rows = await Book.findAll({ order: [['id', 'ASC']] });
      return rows.map(r => ({
        id: String(r.id),
        title: r.title,
        author: r.author,
        genre: r.genre,
        year: r.year,
      }));
    },
    book: async (_, { id }) => {
      const r = await Book.findByPk(id);
      return r
        ? { id: String(r.id), title: r.title, author: r.author, genre: r.genre, year: r.year }
        : null;
    },
  },
  Mutation: {
    addBook: async (_, { title, author, genre, year }) => {
      const created = await Book.create({ title, author, genre: genre ?? null, year: year ?? null });
      return { id: String(created.id), title: created.title, author: created.author, genre: created.genre, year: created.year };
    },
    updateBook: async (_, { id, title, author, genre, year }) => {
      const r = await Book.findByPk(id);
      if (!r) return null;
      if (title !== undefined) r.title = title;
      if (author !== undefined) r.author = author;
      if (genre !== undefined) r.genre = genre;
      if (year !== undefined) r.year = year;
      await r.save();
      return { id: String(r.id), title: r.title, author: r.author, genre: r.genre, year: r.year };
    },
    deleteBook: async (_, { id }) => {
      const deleted = await Book.destroy({ where: { id } });
      return deleted > 0;
    },
  },
};
import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Book = sequelize.define('Book', {
  title: { type: DataTypes.STRING, allowNull: false },
  author: { type: DataTypes.STRING, allowNull: false },
  genre: { type: DataTypes.STRING },
  year: { type: DataTypes.INTEGER }
}, {
  tableName: 'books'
});

export default Book;

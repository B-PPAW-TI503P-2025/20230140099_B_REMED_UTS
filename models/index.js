const sequelize = require('../config/database');
const Book = require('./book.model');
const BorrowLog = require('./borrowLog.model');

// Define associations if needed
// A Book can have many BorrowLogs, but for this simple task we might just keep it simple.
// BorrowLog.belongsTo(Book, { foreignKey: 'bookId' });

module.exports = {
    sequelize,
    Book,
    BorrowLog
};

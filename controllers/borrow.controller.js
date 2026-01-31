const { Book, BorrowLog, sequelize } = require('../models');

// POST /api/borrow (User)
exports.borrowBook = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { bookId, latitude, longitude } = req.body;
        const userId = req.user.id; // From middleware

        if (!userId) {
            await t.rollback();
            return res.status(400).json({ message: 'User ID is required in headers (x-user-id)' });
        }

        // Check if book exists and has stock
        const book = await Book.findByPk(bookId, { transaction: t });
        if (!book) {
            await t.rollback();
            return res.status(404).json({ message: 'Book not found' });
        }

        if (book.stock <= 0) {
            await t.rollback();
            return res.status(400).json({ message: 'Book is out of stock' });
        }

        // Decrement stock
        book.stock -= 1;
        await book.save({ transaction: t });

        // Create borrow log
        const borrowLog = await BorrowLog.create({
            userId,
            bookId,
            latitude,
            longitude
        }, { transaction: t });

        await t.commit();

        res.status(201).json({
            message: 'Book borrowed successfully',
            data: borrowLog
        });

    } catch (error) {
        await t.rollback();
        res.status(500).json({ message: error.message });
    }
};

const express = require('express');
const router = express.Router();
const db = require('../db');

// UPDATE an expense
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { description, amount, category } = req.body;
    try {
        const { rows } = await db.query(
            'UPDATE expenses SET description = $1, amount = $2, category = $3 WHERE id = $4 RETURNING *',
            [description, amount, category, id]
        );
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Expense not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// DELETE an expense
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const { rowCount } = await db.query('DELETE FROM expenses WHERE id = $1', [id]);
        if (rowCount === 0) {
            return res.status(404).json({ error: 'Expense not found' });
        }
        res.json({ message: 'Expense deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;

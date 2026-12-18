
const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// Get all transactions
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch transactions' });
  }
});

// Add a transaction
router.post('/', async (req, res) => {
  try {
    const { title, amount, type, category } = req.body;

    if (!title || !amount || Number(amount) <= 0 ||
        !['income', 'expense'].includes(type) || !category) {
      return res.status(400).json({ message: 'Invalid transaction details' });
    }

    const transaction = await Transaction.create({
      title,
      amount,
      type,
      category
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: 'Failed to add transaction' });
  }
});

// Edit a transaction
router.put('/:id', async (req, res) => {
  try {
    const { title, amount, type, category } = req.body;

    if (!title || !title.trim() || !amount || Number(amount) <= 0 ||
        !['income', 'expense'].includes(type) || !category) {
      return res.status(400).json({ message: 'Invalid transaction details' });
    }

    const updated = await Transaction.findByIdAndUpdate(
      req.params.id,
      { title: title.trim(), amount: Number(amount), type, category },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update transaction' });
  }
});

// Delete a transaction
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Transaction.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete transaction' });
  }
});

module.exports = router;

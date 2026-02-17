import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AddExpenseModal from './AddExpenseModal';

const ExpenseSection = ({ expenses, onAddExpense, onEditExpense, onDeleteExpense }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);

    const handleEditClick = (expense) => {
        setEditingExpense(expense);
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        setEditingExpense(null);
    };

    const handleModalSubmit = (expenseData) => {
        if (editingExpense) {
            onEditExpense(editingExpense.id, expenseData);
        } else {
            onAddExpense(expenseData);
        }
    };

    return (
        <div className="expense-section">
            <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem' }}>
                <h3 className="text-lg font-medium">Expenses</h3>
                <button
                    className="btn btn-outline text-xs"
                    onClick={() => setIsModalOpen(true)}
                >
                    <Plus size={14} /> Add Expense
                </button>
            </div>

            <div className="expense-list">
                {expenses.length > 0 ? (
                    <>
                        <div className="flex justify-between text-secondary text-xs font-bold expense-header">
                            <span style={{ flex: 2 }}>Description</span>
                            <span style={{ flex: 1, textAlign: 'center' }}>Category</span>
                            <span style={{ flex: 1, textAlign: 'right' }}>Amount</span>
                            <span style={{ width: '4rem' }}></span>
                        </div>
                        {expenses.map((expense, index) => (
                            <div key={index} className="flex justify-between items-center expense-item">
                                <span style={{ flex: 2, fontWeight: 500 }}>{expense.description}</span>
                                <span style={{ flex: 1, textAlign: 'center' }}>
                                    <span className="category-badge">
                                        {expense.category}
                                    </span>
                                </span>
                                <span style={{ flex: 1, textAlign: 'right', fontWeight: 'bold' }}>AED {parseFloat(expense.amount).toLocaleString()}</span>
                                <div style={{ width: '4rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', paddingLeft: '1rem' }}>
                                    <button
                                        onClick={() => handleEditClick(expense)}
                                        style={{ background: 'none', border: 'none', color: '#a0a0a0', cursor: 'pointer', padding: 0 }}
                                        title="Edit"
                                        onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                                        onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0a0'}
                                    >
                                        <Pencil size={14} />
                                    </button>
                                    <button
                                        onClick={() => onDeleteExpense(expense.id)}
                                        style={{ background: 'none', border: 'none', color: '#a0a0a0', cursor: 'pointer', padding: 0 }}
                                        title="Delete"
                                        onMouseEnter={(e) => e.currentTarget.style.color = '#ef4444'}
                                        onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0a0'}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </>
                ) : (
                    <p className="text-secondary text-sm text-center" style={{ padding: '2rem' }}>No expenses added yet.</p>
                )}
            </div>

            <AddExpenseModal
                isOpen={isModalOpen}
                onClose={handleModalClose}
                onAddExpense={handleModalSubmit}
                initialData={editingExpense}
            />
        </div>
    );
};

export default ExpenseSection;

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import ExpenseSection from './ExpenseSection';

const ProjectCard = ({ project, onAddExpense, onEditExpense, onDeleteExpense }) => {
    const [expanded, setExpanded] = useState(false);

    // Calculate totals 
    const totalExpenses = project.expenses
        ? project.expenses.reduce((acc, curr) => acc + parseFloat(curr.amount || 0), 0)
        : 0;

    return (
        <div className="card">
            {/* Header Section */}
            <div
                className="flex justify-between items-start card-header"
                onClick={() => setExpanded(!expanded)}
                style={{ cursor: 'pointer' }}
            >
                <div className="flex gap-4">
                    <span className="flex items-center text-primary" style={{ marginTop: '4px' }}>
                        {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                    <div>
                        <h2 className="text-lg text-primary">{project.name}</h2>
                        <p className="text-secondary text-sm">{project.client}</p>
                    </div>
                </div>

                <div className="flex gap-6 text-right">
                    <div>
                        <p className="text-secondary text-xs uppercase tracking-wider">Estimated Budget</p>
                        <p className="text-base font-bold">AED {project.estimatedBudget.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-secondary text-xs uppercase tracking-wider">Remaining Budget</p>
                        <p className="text-base font-bold text-green">AED {project.remainingBudget.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            {/* Expanded Content */}
            {expanded && (
                <div style={{ animation: 'fadeIn 0.3s ease-in' }}>

                    <div className="flex justify-between" style={{ marginTop: '2rem', paddingLeft: '2.5rem' }}>
                        <div>
                            <p className="text-secondary text-xs uppercase tracking-wider">Estimated Budget</p>
                            <p className="text-xl font-bold">AED {project.estimatedBudget.toLocaleString()}</p>
                        </div>
                        <div>
                            <p className="text-secondary text-xs uppercase tracking-wider">Total Expenses</p>
                            <p className="text-xl font-bold">AED {totalExpenses.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-secondary text-xs uppercase tracking-wider">Remaining Budget</p>
                            <p className="text-xl font-bold text-green">AED {project.remainingBudget.toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="divider"></div>

                    <ExpenseSection
                        expenses={project.expenses || []}
                        onAddExpense={onAddExpense}
                        onEditExpense={onEditExpense}
                        onDeleteExpense={onDeleteExpense}
                    />
                </div>
            )}
        </div>
    );
};

export default ProjectCard;

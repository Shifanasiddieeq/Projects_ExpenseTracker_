import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProjectCard from './components/ProjectCard';
import AddProjectModal from './components/AddProjectModal';

function App() {
  const [projects, setProjects] = useState([]);
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch projects from backend
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/projects');
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProject = async (newProjectData) => {
    try {
      const response = await fetch('http://localhost:5000/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProjectData),
      });

      if (response.ok) {
        const newProject = await response.json();
        setProjects([newProject, ...projects]);
      }
    } catch (error) {
      console.error('Error adding project:', error);
    }
  };

  const handleAddExpense = async (projectId, newExpense) => {
    try {
      const response = await fetch(`http://localhost:5000/api/projects/${projectId}/expenses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newExpense),
      });

      if (response.ok) {
        const addedExpense = await response.json();

        setProjects(prevProjects => prevProjects.map(project => {
          if (project.id === projectId) {
            const updatedExpenses = [addedExpense, ...(project.expenses || [])];
            // Ensure numeric addition
            const expenseAmount = parseFloat(addedExpense.amount);
            const currentTotal = parseFloat(project.totalExpenses) || 0;
            const currentBudget = parseFloat(project.estimatedBudget);

            const newTotalExpenses = currentTotal + expenseAmount;
            const newRemainingBudget = currentBudget - newTotalExpenses;

            return {
              ...project,
              expenses: updatedExpenses,
              totalExpenses: newTotalExpenses,
              remainingBudget: newRemainingBudget
            };
          }
          return project;
        }));
      }
    } catch (error) {
      console.error('Error adding expense:', error);
    }
  };

  const handleEditExpense = async (expenseId, updatedExpenseData) => {
    try {
      const response = await fetch(`http://localhost:5000/api/expenses/${expenseId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedExpenseData),
      });

      if (response.ok) {
        const updatedExpense = await response.json();

        setProjects(prevProjects => prevProjects.map(project => {
          // Find the project containing this expense
          const expenseIndex = project.expenses ? project.expenses.findIndex(e => e.id === expenseId) : -1;

          if (expenseIndex !== -1) {
            const oldExpense = project.expenses[expenseIndex];
            const updatedExpenses = [...project.expenses];
            updatedExpenses[expenseIndex] = updatedExpense;

            // Recalculate totals
            const diffAmount = parseFloat(updatedExpense.amount) - parseFloat(oldExpense.amount);
            const newTotalExpenses = parseFloat(project.totalExpenses) + diffAmount;
            const newRemainingBudget = parseFloat(project.estimatedBudget) - newTotalExpenses;

            return {
              ...project,
              expenses: updatedExpenses,
              totalExpenses: newTotalExpenses,
              remainingBudget: newRemainingBudget
            };
          }
          return project;
        }));
      }
    } catch (error) {
      console.error('Error updating expense:', error);
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/expenses/${expenseId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setProjects(prevProjects => prevProjects.map(project => {
          const expenseToDelete = project.expenses ? project.expenses.find(e => e.id === expenseId) : null;

          if (expenseToDelete) {
            const updatedExpenses = project.expenses.filter(e => e.id !== expenseId);

            const amountToRemove = parseFloat(expenseToDelete.amount);
            const currentTotal = parseFloat(project.totalExpenses) || 0;

            const newTotalExpenses = currentTotal - amountToRemove;
            const newRemainingBudget = parseFloat(project.estimatedBudget) - newTotalExpenses;

            return {
              ...project,
              expenses: updatedExpenses,
              totalExpenses: newTotalExpenses,
              remainingBudget: newRemainingBudget
            };
          }
          return project;
        }));
      }
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <Header onAddProject={() => setIsAddProjectModalOpen(true)} />

      {projects.length > 0 ? (
        projects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            onAddExpense={(expense) => handleAddExpense(project.id, expense)}
            onEditExpense={handleEditExpense}
            onDeleteExpense={handleDeleteExpense}
          />
        ))
      ) : (
        <div style={{ textAlign: 'center', marginTop: '4rem', color: '#666' }}>
          <p>No projects found. Add a new project to get started.</p>
        </div>
      )}

      <AddProjectModal
        isOpen={isAddProjectModalOpen}
        onClose={() => setIsAddProjectModalOpen(false)}
        onAddProject={handleAddProject}
      />
    </div>
  );
}

export default App;

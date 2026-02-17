const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all projects with expenses
router.get('/', async (req, res) => {
    try {
        const query = `
      SELECT 
        p.*, 
        COALESCE(
          json_agg(
            json_build_object(
              'id', e.id,
              'description', e.description,
              'amount', e.amount,
              'category', e.category,
              'created_at', e.created_at
            )
          ) FILTER (WHERE e.id IS NOT NULL), 
          '[]'
        ) as expenses,
        COALESCE(SUM(e.amount), 0) as "totalExpenses"
      FROM projects p
      LEFT JOIN expenses e ON p.id = e.project_id
      GROUP BY p.id
      ORDER BY p.created_at DESC;
    `;
        const { rows } = await db.query(query);

        
        const projects = rows.map(row => ({
            ...row,
            estimatedBudget: parseFloat(row.estimated_budget),
            remainingBudget: parseFloat(row.estimated_budget) - parseFloat(row.totalExpenses),
            totalExpenses: parseFloat(row.totalExpenses)
        }));

        res.json(projects);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// CREATE a new project
router.post('/', async (req, res) => {
    const { name, client, estimatedBudget } = req.body;
    try {
        const { rows } = await db.query(
            'INSERT INTO projects (name, client, estimated_budget) VALUES ($1, $2, $3) RETURNING *',
            [name, client, estimatedBudget]
        );
        
        const newProject = {
            ...rows[0],
            estimatedBudget: parseFloat(rows[0].estimated_budget),
            totalExpenses: 0,
            remainingBudget: parseFloat(rows[0].estimated_budget),
            expenses: []
        };
        res.status(201).json(newProject);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// ADD an expense to a project
router.post('/:id/expenses', async (req, res) => {
    const { id } = req.params;
    const { description, amount, category } = req.body;
    try {
        const { rows } = await db.query(
            'INSERT INTO expenses (project_id, description, amount, category) VALUES ($1, $2, $3, $4) RETURNING *',
            [id, description, amount, category]
        );
        res.status(201).json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET a single project with expenses
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const query = `
      SELECT 
        p.*, 
        COALESCE(
          json_agg(
            json_build_object(
              'id', e.id,
              'description', e.description,
              'amount', e.amount,
              'category', e.category,
              'created_at', e.created_at
            )
          ) FILTER (WHERE e.id IS NOT NULL), 
          '[]'
        ) as expenses,
        COALESCE(SUM(e.amount), 0) as "totalExpenses"
      FROM projects p
      LEFT JOIN expenses e ON p.id = e.project_id
      WHERE p.id = $1
      GROUP BY p.id;
    `;
        const { rows } = await db.query(query, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Project not found' });
        }

        const project = {
            ...rows[0],
            estimatedBudget: parseFloat(rows[0].estimated_budget),
            remainingBudget: parseFloat(rows[0].estimated_budget) - parseFloat(rows[0].totalExpenses),
            totalExpenses: parseFloat(rows[0].totalExpenses)
        };

        res.json(project);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET expenses for a project
router.get('/:id/expenses', async (req, res) => {
    const { id } = req.params;
    try {
        const { rows } = await db.query(
            'SELECT * FROM expenses WHERE project_id = $1 ORDER BY created_at DESC',
            [id]
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;

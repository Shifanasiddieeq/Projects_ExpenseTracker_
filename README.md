# Projects & Expense Tracker

A full-stack web application to manage projects and track expenses.  
Users can create projects, set budgets, and log expenses for each project.

---

##  Setup Instructions

1. Clone the repository

git clone https://github.com/yourusername/projects-expense-tracker.git
cd projects-expense-tracker

2.Install backend dependencies
cd backend
npm install

3.Install frontend dependencies
cd frontend
npm install

4.Set up PostgreSQL
Create a database in PostgreSQL (example: projects_expense_db)
Create a .env file in the backend folder with:
PORT=5000
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=projects_expense_db

5.Run database migrations or scripts if any (optional, depending on your setup)

6.Run the project
Backend: cd backend / npm run dev   
Frontend : cd frontend  / npm run dev

## Database Schema (PostgreSQL)
Projects Table

Column	Type	Description
id	SERIAL PK	Unique project ID
name	VARCHAR	Project name
client	VARCHAR	Client name
estimated_budget	NUMERIC	Project budget
created_at	TIMESTAMP	Project creation date

Expenses Table

Column	Type	Description
id	SERIAL PK	Expense ID
project_id	INT FK	References Projects(id)
description	VARCHAR	Expense description
amount	NUMERIC	Expense amount
category	VARCHAR	Expense category (e.g., travel, material)
created_at	TIMESTAMP	Expense creation date

Relationships:   One Project → Many Expenses

## Assumptions Made

Each user can have multiple projects.
Only the project owner can add/edit expenses.
Budget cannot be negative.
PostgreSQL is used as the database.

## Improvements With More Time

Add unit and integration testing (Jest).
Improve UI/UX for better user experience.
Add pagination and search for projects and expenses.
Role-based authentication (admin, user).
Add analytics dashboard (total expenses, budget remaining).
Deploy full-stack app on cloud (AWS or Render).
Add email notifications for budget alerts.




# SpendWise – Personal Income & Expense Tracker

## Project Overview
SpendWise is a MERN stack web application that helps users manage their personal income and expenses.

## Features
- Add income and expense transactions.
- Edit existing transactions.
- Delete transactions.
- View total income, expenses and balance.
- Categorize transactions.
- Store transaction data in MongoDB.
- Input validation and error handling.

## Technology Stack
- Frontend: React.js, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas

## Project Structure
- `frontend/` – React application
- `backend/` – Express server, API routes and MongoDB model

## Installation and Setup

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SpendWise
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and add your MongoDB connection string.

Start the backend:
```bash
node server.js
```

### 3. Frontend setup

Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/transactions` | Get all transactions |
| POST | `/api/transactions` | Add transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |

## Code0 AI Usage
Document 3–5 actual activities performed using Code0 AI, explaining how the suggestions were used and independently tested.

## Testing
The application was tested for adding, editing, deleting and retaining transactions after refreshing the dashboard.

## Author
B.Sc. Computer Science Student

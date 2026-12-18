# SpendWise – Personal Income & Expense Tracker

## Project Overview

SpendWise is a MERN stack web application that helps users manage their personal income and expenses. It allows users to add, edit, delete, and track transactions through a simple dashboard.

## Features

- Add income and expense transactions.
- Edit existing transactions.
- Delete transactions.
- View total income, total expenses, and current balance.
- Categorize transactions.
- Store transaction data in MongoDB Atlas.
- Input validation and error handling.
- Retain transaction data after refreshing the dashboard.

## Technology Stack

- **Frontend:** React.js, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Development Tools:** Visual Studio Code, Git, GitHub

## Project Structure

```text
SpendWise/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/aditikate3395-arch/SpendWise.git
cd SpendWise
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example`.

Add your MongoDB connection string to the `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

**Note:** Replace the placeholder with your own MongoDB Atlas connection string. Never upload your actual `.env` file to GitHub.

Start the backend server:

```bash
node server.js
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/transactions` | Get all transactions |
| POST | `/api/transactions` | Add a new transaction |
| PUT | `/api/transactions/:id` | Update an existing transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |

## Testing

The application was independently tested for:

- Adding income and expense transactions.
- Editing existing transactions.
- Deleting transactions.
- MongoDB database connectivity.
- Retaining transaction data after refreshing the dashboard.

## AI Tool Usage – CodeZero

CodeZero AI IDE by Frigga Labs was installed and configured in Visual Studio Code.

### Activities Attempted

1. Installed the CodeZero AI IDE extension.
2. Signed in using a Frigga account.
3. Installed and authenticated GitHub Copilot CLI as required by CodeZero.
4. Submitted prompts requesting a project file listing and a code review for bugs, missing validations, and error-handling issues.

### Outcome

The prompts were submitted, but CodeZero did not display a review report or an error message. No CodeZero-generated code changes were applied.

### Independent Verification

The project was independently developed and tested. Frontend and backend execution, MongoDB connectivity, and transaction operations were verified manually.

## Author

B.Sc. Computer Science Student
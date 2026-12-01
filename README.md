# MERN Stack CRM Application

## Project Overview

A Customer Relationship Management (CRM) application developed using the MERN stack. It helps users manage customers, leads, and tasks through a simple and user-friendly interface.

## Features

- User Registration and Login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected routes
- Customer Management (CRUD)
- Lead Management (CRUD)
- Task Management (CRUD)
- MongoDB database integration
- React frontend connected to Express backend

## Technologies Used

**Frontend**
- React.js
- Vite
- React Router DOM
- Axios
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
crm-project/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd crm-project
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the frontend in your browser:

http://localhost:5173

## Application Modules

### Authentication
- Register a new user.
- Login using registered credentials.
- Access protected pages after authentication.

### Customers
- Add customers.
- View customer details.
- Update customer information.
- Delete customers.

### Leads
- Create and manage leads.
- View lead information.
- Update and delete leads.

### Tasks
- Create tasks.
- View tasks.
- Update and delete tasks.

## API Base URL

http://localhost:5000/api

## Demo

A demonstration video of the CRM application is included with the project submission.

## Author

Developed as a MERN Stack CRM project.

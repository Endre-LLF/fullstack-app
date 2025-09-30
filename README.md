# Fullstack Application with Authentication

A simple fullstack application with user authentication, featuring a React frontend and Node.js/Express backend.

## Prerequisites

- Node.js and npm
- PostgreSQL database
- TypeScript

## Setup Instructions

1. **Database Setup**
   ```bash
   # Login to PostgreSQL
   psql -U postgres
   
   # Run the initialization script
   \i backend/init.sql
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env  # Create and update with your database credentials
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

## Default Users

The application comes with three default users:
- Email: user1@example.com, Password: password123
- Email: user2@example.com, Password: password123
- Email: user3@example.com, Password: password123

## Available Scripts

### Backend
- `npm run dev`: Start the development server
- `npm run build`: Build the TypeScript code
- `npm start`: Run the built code

### Frontend
- `npm start`: Start the development server
- `npm run build`: Create a production build
- `npm test`: Run tests
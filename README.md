# Personal Expense Tracker

A full stack personal expense tracker built with NestJS, Next.js, and Prisma.

## Features

- **Authentication**: JWT-based login and registration.
- **Expense Management**: CRUD operations for tracking expenses.
- **Dashboard**: Visual statistics including total spending, monthly totals, and category-wise grouping.
- **Modern UI**: Built with Tailwind CSS and Lucide React.
- **API Documentation**: Integrated Swagger UI.

## Prerequisites

- Node.js (v18+)
- PostgreSQL (or any other DB supported by Prisma)

## Setup Instructions

### Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables (see `.env.example`).
4. Run Prisma migrations to set up the database:
   ```bash
   npx prisma migrate dev
   ```
5. Start the development server:
   ```bash
   npm run start:dev
   ```

Swagger documentation will be available at `http://localhost:3000/api`.

### Frontend

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables (see `.env.example`).
4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3001` (or your local Next.js port).

## Project Structure

- `backend/`: NestJS source code and Prisma schema.
- `frontend/`: Next.js application (App Router).

# Comprehensive Setup Guide - Personal Expense Tracker

Follow these steps precisely to set up and run the application on your local machine.

## 1. Prerequisites
- **Node.js**: Version 18 or higher.
- **PostgreSQL**: Ensure PostgreSQL is installed and running.
- **Terminal/CLI**: Access to a terminal to run commands.

---

## 2. Database Configuration

### A. Create the Database
1. Open your PostgreSQL client (like pgAdmin, DBeaver, or `psql`).
2. Run the following SQL command:
   ```sql
   CREATE DATABASE expense_tracker;
   ```

### B. Configure Backend `.env`
1. Go to `c:\Users\user\Desktop\EXPENSE TRACKER\backend\.env`.
2. Update the `DATABASE_URL` line. 
   - Replace `postgres` with your PostgreSQL username.
   - Replace `password` with your PostgreSQL password.
   - URL Format: `postgresql://USER:PASSWORD@localhost:5432/expense_tracker?schema=public`

---

## 3. Backend Setup

1. **Open a Terminal** and navigate to the backend folder:
   ```powershell
   cd "c:\Users\user\Desktop\EXPENSE TRACKER\backend"
   ```
2. **Install Dependencies**:
   ```powershell
   npm install
   ```
3. **Run Database Migrations**:
   This step creates the required tables (`User`, `Expense`) in your `expense_tracker` database.
   ```powershell
   npx prisma migrate dev --name init
   ```
4. **Generate Prisma Client**:
   ```powershell
   npx prisma generate
   ```
5. **Start the Backend**:
   ```powershell
   npm run start:dev
   ```
   *The backend should now be running at `http://localhost:3000`.*

---

## 4. Frontend Setup

1. **Open a Second Terminal** and navigate to the frontend folder:
   ```powershell
   cd "c:\Users\user\Desktop\EXPENSE TRACKER\frontend"
   ```
2. **Install Dependencies**:
   ```powershell
   npm install
   ```
3. **Check Environment Variables**:
   Ensure `frontend/.env.local` exists with the following content:
   ```env
   NEXT_PUBLIC_API_URL="http://localhost:3000"
   ```
4. **Start the Frontend**:
   ```powershell
   npm run dev
   ```
   *The frontend should now be running at `http://localhost:3001` (or the port shown in your terminal).*

---

## 5. Using the Application

### Authentication Flow
1. **Register**: Go to `http://localhost:3001/register` and create an account.
2. **Login**: Go to `http://localhost:3001/login` and sign in.
3. **Protected Access**: Once logged in, you will be redirected to the Dashboard.

### Dashboard Features
- **Add Expense**: Click the "Add Expense" button to record a new transaction.
- **Edit/Delete**: Use the icons in the "Recent Transactions" table to modify or remove records.
- **Charts**: The pie chart will automatically update based on the categories of your expenses.

### API Documentation
You can view and test the backend endpoints directly using Swagger:
- **URL**: `http://localhost:3000/api`

---

## Troubleshooting
- **Prisma Connection Error**: Double-check your `DATABASE_URL` in `backend/.env`. Ensure the database `expense_tracker` exists.
- **Port Conflict**: If port 3000 or 3001 is already in use, the applications will try to use the next available port. Check the terminal output for the exact URL.
- **CORS Errors**: The backend is configured to allow requests from the frontend, but ensure both are running simultaneously.

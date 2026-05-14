# Military Asset Management System - Backend

## Tech Stack Justification

### Backend: Node.js + Express + TypeScript
- **Node.js**: Fast, scalable, and efficient for I/O operations
- **Express**: Lightweight framework with middleware support for RBAC
- **TypeScript**: Type safety reduces bugs and improves code quality

### Database: MySQL
- **Relational Structure**: Asset movements, purchases, and transfers require strong relationships
- **ACID Compliance**: Critical for military asset tracking accuracy
- **Transaction Support**: Ensures data integrity during transfers
- **Query Performance**: Optimized for complex joins and aggregations needed for dashboard metrics

### Authentication: JWT
- **Stateless**: Scalable across multiple servers
- **Secure**: Token-based authentication with expiration
- **Role-Based**: Easy to implement RBAC with JWT claims

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Setup MySQL database:
- Follow instructions in `DATABASE_SETUP.md`
- Run all SQL queries to create tables and sample data

3. Configure environment:
```bash
cp .env.example .env
```
Edit `.env` with your database credentials

4. Start development server:
```bash
npm run dev
```

Server runs on http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Dashboard
- `GET /api/dashboard/metrics` - Get dashboard metrics with filters

### Purchases
- `GET /api/purchases` - Get all purchases
- `POST /api/purchases` - Create new purchase

### Transfers
- `GET /api/transfers` - Get all transfers
- `POST /api/transfers` - Create new transfer

### Assignments
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments` - Create new assignment

### Expenditures
- `GET /api/expenditures` - Get all expenditures
- `POST /api/expenditures` - Create new expenditure

### Reference Data
- `GET /api/bases` - Get all bases
- `GET /api/equipment-types` - Get all equipment types

## Role-Based Access Control

### Admin
- Full access to all operations
- Can view and manage all bases

### Base Commander
- Access limited to assigned base
- Can create purchases, transfers, assignments, and expenditures
- Can only view data for their base

### Logistics Officer
- Can create purchases and transfers
- Can view data for all bases
- Cannot create assignments or expenditures

## Security Features

- JWT authentication on all protected routes
- Password hashing with bcrypt
- Role-based middleware authorization
- Audit logging for all transactions
- SQL injection prevention with parameterized queries

## Database Design

The database uses a normalized relational structure:

- **users**: Store user credentials and roles
- **bases**: Military base information
- **equipment_types**: Types of equipment/assets
- **purchases**: Record of asset purchases
- **transfers**: Asset transfers between bases
- **assignments**: Assets assigned to personnel
- **expenditures**: Assets expended/used
- **audit_logs**: Complete audit trail of all operations

All transactions are logged for accountability and transparency.

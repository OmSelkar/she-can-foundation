# She Can Foundation - Contact Portal

Built with Next.js (App Router), Prisma, PostgreSQL, and TailwindCSS.

## Quick Start Guide

Follow these steps to get the app running locally in under 2 minutes.

### Prerequisites
- Node.js (v18+)
- Docker Desktop (for the local database)

### 1. Clone & Install
```bash
git clone https://github.com/OmSelkar/she-can-foundation.git
cd she-can-foundation
npm install
```
### 2. Environment Setup
Copy the example environment file to create your local .env:

```bash
.env.example -> .env
```

### 3. Start the Database
Make sure Docker is running, then spin up the local PostgreSQL database:

```bash
docker-compose up -d
```
### 4. Initialize the Database Schema
Push the Prisma schema to your new local database:

```bash
npx prisma db push
```

### 5. Run the App
```bash
npm run dev
Open http://localhost:3000 to view the form.

Open http://localhost:3000/admin-secret to view the admin panel (Password is in your .env file).
```
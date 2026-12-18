# Trading Journal

A full-stack trading journal application built with:

- React
- TypeScript
- TailwindCSS
- Node.js
- Express
- PostgreSQL (Prisma ORM)

## Features

• User authentication  
• Dashboard statistics  
• Trade tracking  
• Win rate calculation  
• P/L tracking  

## Tech Stack

Frontend:
- React
- Vite
- TypeScript
- TailwindCSS

Backend:
- Node.js
- Express
- PostgreSQL (Prisma ORM)

## Setup

You'll need Node.js and a PostgreSQL database.

Backend:
```bash
cd backend
npm install
cp .env.example .env    # then add your DATABASE_URL and JWT_SECRET
npx prisma migrate dev
npm run dev
```

Frontend:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

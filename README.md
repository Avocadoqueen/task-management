# Task Management Website for University

A full-stack task management application built for university use.

## Project Structure

- `frontend/` - Next.js frontend application
- `backend/` - Node.js/Express backend API

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install all dependencies:
```bash
npm run install:all
```

2. Set up environment variables:
   - Copy `backend/.env.example` to `backend/.env` and configure
   - Copy `frontend/.env.example` to `frontend/.env.local` and configure

3. Start development servers:
```bash
npm run dev
```

This will start both frontend (usually on http://localhost:3000) and backend (usually on http://localhost:5000) concurrently.

## Features

- Task creation and management
- User authentication
- Task assignment and tracking
- Due date management
- Priority levels
- Status tracking


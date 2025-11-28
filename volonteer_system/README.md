# Volunteer Foundation System

A comprehensive system for managing volunteers, events, and donations.

## Project Structure

### Backend (Django + DRF)

- `backend/volunteer_foundation/` - Main Django project
- `backend/apps/` - Django apps for different functionalities:
  - `core/` - Core functionality
  - `donations/` - Donation management
  - `events/` - Event management
  - `users/` - User management
  - `volunteers/` - Volunteer management

### Frontend (React + TypeScript)

- `frontend/src/` - React application source code
- `frontend/public/` - Static assets

## Setup Instructions

### Backend Setup

1. Navigate to `backend/` directory
2. Create virtual environment: `python -m venv venv`
3. Activate virtual environment: `venv\Scripts\activate` (Windows)
4. Install dependencies: `pip install -r requirements/requirements.txt`
5. Run migrations: `python manage.py migrate`
6. Start server: `python manage.py runserver`

### Frontend Setup

1. Navigate to `frontend/` directory
2. Install dependencies: `npm install`
3. Start development server: `npm start`

## Features

- Volunteer registration and management
- Event creation and management
- Donation tracking
- User authentication
- Admin panel for system management

## Technologies Used

- Backend: Django, Django REST Framework, PostgreSQL
- Frontend: React, TypeScript, Redux Toolkit

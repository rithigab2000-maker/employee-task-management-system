# Employee Task Management System

A full-stack web application built with React and Django REST Framework for managing employee tasks.

## Features

- JWT Authentication
- Create Tasks
- View Tasks
- Update Task Status
- REST API Integration
- React Dashboard

## Tech Stack

Frontend
- React
- Axios
- CSS

Backend
- Django
- Django REST Framework
- Simple JWT

Database
- SQLite

## Installation

### Backend

cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver


### Frontend


cd frontend
npm install
npm run dev


## API Endpoints

| Method | Endpoint |
|------|------|
| POST | /api/token |
| GET | /api/tasks |
| POST | /api/tasks |
| PUT | /api/tasks/{id} |



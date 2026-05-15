# Finance Project

This repository contains a Django REST backend and a Vue 3 frontend.

## Frontend

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

## Backend

Install Python dependencies:

```bash
python -m pip install -r requirements.txt
```

Run Django migrations:

```bash
python manage.py migrate
```

Create a superuser if needed:

```bash
python manage.py createsuperuser
```

Run backend server:

```bash
python manage.py runserver
```

The frontend expects the API at `http://127.0.0.1:8000/api/`.

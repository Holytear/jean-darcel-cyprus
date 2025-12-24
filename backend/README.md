# Jean Darcel Cyprus - Backend API

Django REST API for Jean Darcel Cyprus medical aesthetic center.

## Teknolojiler

- **Django 5.1** - Web framework
- **Django REST Framework** - API framework
- **PostgreSQL** - Database
- **Channels** - WebSocket support
- **JWT** - Authentication
- **Daphne** - ASGI server

## Kurulum

### 1. Virtual Environment Oluştur

```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

### 2. Bağımlılıkları Yükle

```bash
pip install -r requirements.txt
```

### 3. Environment Variables

`.env` dosyası oluşturun (`.env.example` dosyasını kopyalayın):

```bash
cp .env.example .env
```

Gerekli değerleri güncelleyin.

### 4. PostgreSQL Veritabanı Oluştur

```sql
CREATE DATABASE jean_darcel_db;
CREATE USER postgres WITH PASSWORD 'postgres123';
ALTER ROLE postgres SET client_encoding TO 'utf8';
ALTER ROLE postgres SET default_transaction_isolation TO 'read committed';
ALTER ROLE postgres SET timezone TO 'Europe/Istanbul';
GRANT ALL PRIVILEGES ON DATABASE jean_darcel_db TO postgres;
```

### 5. Migration ve Superuser

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
```

### 6. Development Server'ı Başlat

```bash
python manage.py runserver
```

API: [http://localhost:8000/api/](http://localhost:8000/api/)  
Admin: [http://localhost:8000/admin/](http://localhost:8000/admin/)

## API Endpoints

### Core
- `GET /api/health/` - Health check

### Users
- `POST /api/users/register/` - User registration
- `POST /api/users/login/` - User login
- `POST /api/users/refresh/` - Refresh token
- `GET /api/users/profile/` - Get user profile

### Appointments
- `GET /api/appointments/` - List appointments
- `POST /api/appointments/` - Create appointment
- `GET /api/appointments/{id}/` - Get appointment detail
- `PUT /api/appointments/{id}/` - Update appointment
- `DELETE /api/appointments/{id}/` - Delete appointment

### Services
- `GET /api/services/` - List services
- `GET /api/services/{slug}/` - Get service detail

### Gallery
- `GET /api/gallery/photos/` - List photos
- `GET /api/gallery/videos/` - List videos

### Blog
- `GET /api/blog/posts/` - List blog posts
- `GET /api/blog/posts/{slug}/` - Get post detail
- `GET /api/blog/categories/` - List categories

### Chat
- `WebSocket /ws/chat/{room_name}/` - Live chat

## Django Apps

### apps.core
- Health checks
- Base models
- Common utilities

### apps.users
- User authentication
- User profiles
- JWT token management

### apps.appointments
- Appointment booking
- Appointment management
- Email notifications

### apps.services
- Services management
- Service categories
- Service details

### apps.gallery
- Photo gallery
- Video gallery
- Media management

### apps.blog
- Blog posts
- Categories
- Tags
- Comments

### apps.chat
- Live chat support
- WebSocket connections
- Chat history

## Development

### Create Django App

```bash
python manage.py startapp app_name apps/app_name
```

### Make Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### Create Superuser

```bash
python manage.py createsuperuser
```

### Run Tests

```bash
python manage.py test
```

## Production

### With Gunicorn

```bash
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```

### With Daphne (for WebSocket support)

```bash
daphne -b 0.0.0.0 -p 8000 config.asgi:application
```

### Docker

```bash
docker build -t jean-darcel-backend .
docker run -p 8000:8000 jean-darcel-backend
```

## Destek

Sorularınız için: info@jeandarcelcyprus.com


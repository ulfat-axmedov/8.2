# O'quv Markazi - Learning Center API

Bu loyiha NestJS yordamida yaratilgan o'quv markazi API servisi bo'lib, kurslar va talabalarni boshqarish uchun mo'ljallangan.

## 📁 Loyiha Tuzilmasi

```
src/
├── modules/
│   ├── course/                 # Kurslar moduli
│   │   ├── course.controller.ts
│   │   ├── course.service.ts
│   │   ├── course.entity.ts
│   │   ├── course.module.ts
│   │   ├── create-course.dto.ts
│   │   └── update-course.dto.ts
│   └── student/                # Talabalar moduli
│       ├── student.controller.ts
│       ├── student.service.ts
│       ├── student.entity.ts
│       ├── student.module.ts
│       ├── create-student.dto.ts
│       └── update-student.dto.ts
├── app.controller.ts
├── app.service.ts
├── app.module.ts
└── main.ts
```

## 🚀 Xususiyatlar

- **Kurslar boshqaruvi**: Kurslarni yaratish, ko'rish, yangilash va o'chirish
- **Talabalar boshqaruvi**: Talabalarni ro'yxatga olish va boshqarish
- **Redis kesh**: Tez ishlash uchun Redis orqali keshlash
- **Ma'lumotlar bazasi**: MySQL/MariaDB orqali ma'lumotlar saqlash
- **Docker**: Docker Compose orqali oson deploy qilish
- **Validation**: Ma'lumotlarni tekshirish va validatsiya
- **Modular arxitektura**: Har bir feature uchun alohida modul

## 🛠 Texnologiyalar

- **Backend**: NestJS, TypeScript
- **Ma'lumotlar bazasi**: MySQL 8.0
- **Kesh**: Redis 7
- **ORM**: TypeORM
- **Validation**: class-validator
- **Containerization**: Docker & Docker Compose

## 📦 O'rnatish va ishga tushirish

### 1. Loyihani klonlash

```bash
git clone <repository-url>
cd doccer
```

### 2. Dependencies o'rnatish

```bash
npm install
```

### 3. Muhit o'zgaruvchilarini sozlash

`.env` faylini yarating:

```env
# Ma'lumotlar bazasi sozlamalari
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USERNAME=developer
DATABASE_PASSWORD=bismillah
DATABASE_NAME=learning_center

# Redis sozlamalari
REDIS_HOST=localhost
REDIS_PORT=6379

# Umumiy sozlamalar
NODE_ENV=development
PORT=3000
```

### 4. Docker Compose orqali ishga tushirish

```bash
# Barcha servislarni ishga tushirish
docker-compose up -d

# Loglarni ko'rish
docker-compose logs -f
```

### 5. Development rejimda ishga tushirish

```bash
# Avval Docker orqali MySQL va Redis ni ishga tushiring
docker-compose up -d mysql redis

# Keyin NestJS ilovasini ishga tushiring
npm run start:dev
```

## 🔗 API Endpoints

### Kurslar (`/api/courses`)

| Method | Endpoint | Tavsif |
|--------|----------|--------|
| GET | `/api/courses` | Barcha kurslar ro'yxati |
| GET | `/api/courses/:id` | Bitta kurs ma'lumotlari |
| POST | `/api/courses` | Yangi kurs yaratish |
| PATCH | `/api/courses/:id` | Kursni yangilash |
| DELETE | `/api/courses/:id` | Kursni o'chirish |
| GET | `/api/courses/:id/students-count` | Kurs talabalar soni |

### Talabalar (`/api/students`)

| Method | Endpoint | Tavsif |
|--------|----------|--------|
| GET | `/api/students` | Barcha talabalar ro'yxati |
| GET | `/api/students?search=nom` | Talabalarni qidirish |
| GET | `/api/students/:id` | Bitta talaba ma'lumotlari |
| GET | `/api/students/by-course/:courseId` | Kurs bo'yicha talabalar |
| POST | `/api/students` | Yangi talaba ro'yxatga olish |
| PATCH | `/api/students/:id` | Talaba ma'lumotlarini yangilash |
| DELETE | `/api/students/:id` | Talabani o'chirish |

## 💾 Ma'lumotlar tuzilishi

### Course (Kurs)

```json
{
  "id": 1,
  "name": "JavaScript Asoslari",
  "description": "JavaScript dasturlash tilining asoslari",
  "price": 500000,
  "duration_hours": 40,
  "instructor": "Ahmad Karimov",
  "is_active": true,
  "created_at": "2025-01-01T00:00:00.000Z",
  "updated_at": "2025-01-01T00:00:00.000Z"
}
```

### Student (Talaba)

```json
{
  "id": 1,
  "first_name": "Ali",
  "last_name": "Valiyev",
  "email": "ali@example.com",
  "phone": "+998901234567",
  "birth_date": "2000-01-01",
  "address": "Toshkent, Uzbekistan",
  "course_id": 1,
  "is_active": true,
  "created_at": "2025-01-01T00:00:00.000Z",
  "updated_at": "2025-01-01T00:00:00.000Z"
}
```

## 🔧 Development

```bash
# Ilovani development rejimda ishga tushirish
npm run start:dev

# Build qilish
npm run build

# Testlar
npm run test

# Linting
npm run lint
```

## 🏭 Production

```bash
# Docker Compose orqali production
docker-compose up -d

# Yoki manual
npm run build
npm run start:prod
```

## ⚡ Redis Kesh

Tizim quyidagi ma'lumotlarni keshlab saqlaydi:

- Kurslar ro'yxati (10 daqiqa)
- Bitta kurs ma'lumotlari (5 daqiqa)
- Talabalar ro'yxati (10 daqiqa)
- Bitta talaba ma'lumotlari (5 daqiqa)
- Kurs bo'yicha talabalar (5 daqiqa)
- Qidiruv natijalari (3 daqiqa)

## 📝 Misol So'rovlar

### Yangi kurs yaratish

```bash
curl -X POST http://localhost:3000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Python Asoslari",
    "description": "Python dasturlash tili asoslari",
    "price": 600000,
    "duration_hours": 50,
    "instructor": "Bobur Rahimov"
  }'
```

### Talabani ro'yxatga olish

```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Aziza",
    "last_name": "Karimova",
    "email": "aziza@example.com",
    "phone": "+998901234567",
    "course_id": 1
  }'
```

## 🐳 Docker Commands

```bash
# Barcha servislarni ishga tushirish
docker-compose up -d

# Loglarni ko'rish
docker-compose logs -f app

# Servislarni to'xtatish
docker-compose down

# Ma'lumotlar bazasi bilan birga to'xtatish
docker-compose down -v
```

## 🤝 Hissa qo'shish

1. Loyihani fork qiling
2. Feature branch yarating (`git checkout -b feature/yangi-xususiyat`)
3. O'zgarishlarni commit qiling (`git commit -am 'Yangi xususiyat qo'shildi'`)
4. Branch ni push qiling (`git push origin feature/yangi-xususiyat`)
5. Pull Request yarating

## 📄 Litsenziya

Bu loyiha MIT litsenziyasi ostida tarqatiladi.

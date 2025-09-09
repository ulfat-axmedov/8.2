# Node.js rasmini olish
FROM node:18-alpine

# Ish katalogini yaratish
WORKDIR /app

# Package fayllarini nusxalash
COPY package*.json ./

# Dependencies o'rnatish
RUN npm install

# Barcha fayllarni nusxalash
COPY . .

# Ilovani build qilish
RUN npm run build

# Port ochish
EXPOSE 3000

# Ilovani ishga tushirish
CMD ["npm", "run", "start:prod"]

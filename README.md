# 🛒 Webshop - Full Stack E-commerce Platform

Modern, full-stack webáruház Laravel backend és Angular frontend technológiákkal.

## 🚀 Technológiák

### Backend
- **Laravel 11.x** - PHP keretrendszer
- **MySQL** - Adatbázis
- **Laravel Sanctum** - API autentikáció
- **RESTful API** - Backend architektúra

### Frontend
- **Angular 18+** - Standalone komponensek
- **TypeScript** - Típusbiztos fejlesztés
- **RxJS** - Reaktív programozás
- **Responsive Design** - Mobil-first megközelítés

## 📋 Funkciók

### Vásárlói Funkciók
- ✅ Termékek böngészése kategóriák szerint
- ✅ Termék keresés és szűrés
- ✅ Kosár kezelés (localStorage)
- ✅ Pénztár és rendelés leadás
- ✅ Rendelés visszaigazolás

### Admin Funkciók
- ✅ Admin bejelentkezés
- ✅ Dashboard statisztikákkal
- ✅ Vásárlók kezelése (CRUD)
- ✅ Termékek kezelése (CRUD)
- ✅ Rendelések kezelése és áttekintés
- ✅ Kategóriák kezelése

## 🛠️ Telepítés

### Előfeltételek
- PHP 8.2+
- Composer
- Node.js 18+
- npm
- MySQL
- XAMPP vagy hasonló (opcionális)

### Backend telepítés

```bash
# Navigálj a backend mappába
cd backend

# Composer csomagok telepítése
composer install

# .env fájl létrehozása
copy .env.example .env

# Alkalmazás kulcs generálása
php artisan key:generate

# Adatbázis konfiguráció a .env fájlban
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=webshop
DB_USERNAME=root
DB_PASSWORD=

# Adatbázis migrációk és seedek futtatása
php artisan migrate:fresh --seed

# Backend szerver indítása
php artisan serve
```

A backend elérhető: `http://127.0.0.1:8000`

### Frontend telepítés

```bash
# Navigálj a frontend mappába
cd frontend

# PowerShell script execution engedélyezése (Windows)
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# npm csomagok telepítése
npm install

# Angular dev szerver indítása
npm start
```

A frontend elérhető: `http://localhost:4200`

## 👤 Teszt Felhasználók

### Admin fiók
- **Email:** admin@webshop.com
- **Jelszó:** password123

### Második admin fiók
- **Email:** test@webshop.com
- **Jelszó:** test123

## 📁 Projekt Struktúra

```
webshop/
├── backend/                # Laravel backend
│   ├── app/
│   │   ├── Http/Controllers/  # API Controllers
│   │   └── Models/            # Eloquent Models
│   ├── database/
│   │   ├── migrations/        # Adatbázis migrációk
│   │   └── seeders/           # Teszt adatok
│   ├── routes/
│   │   └── api.php            # API útvonalak
│   └── ...
│
└── frontend/               # Angular frontend
    ├── src/
    │   ├── app/
    │   │   ├── core/          # Szolgáltatások, modellek
    │   │   ├── pages/         # Oldal komponensek
    │   │   └── shared/        # Megosztott komponensek
    │   └── styles.css         # Globális stílusok
    └── ...
```

## 🔗 API Végpontok

### Publikus API
- `GET /api/products` - Összes termék
- `GET /api/products/{id}` - Termék részletek
- `GET /api/categories` - Összes kategória
- `POST /api/orders` - Új rendelés
- `POST /api/payments` - Fizetés létrehozása

### Védett API (Bearer Token szükséges)
- `POST /api/login` - Admin bejelentkezés
- `POST /api/logout` - Kijelentkezés
- `GET /api/dashboard` - Dashboard statisztikák
- `GET /api/customers` - Vásárlók listája
- `POST /api/customers` - Vásárló létrehozása
- `GET /api/admin/products` - Termékek kezelése
- `GET /api/admin/orders` - Rendelések kezelése

## 🎨 Funkció Highlights

### Termék Katalógus
- 20+ termék 8 kategóriában
- Valódi termék képek (Unsplash)
- Kategóriák: Elektronika, Ruházat, Élelmiszer, Könyv, Sport, Otthon

### Kosár Rendszer
- LocalStorage alapú perzisztencia
- Valós idejű frissítések
- Mennyiség módosítás
- Kosár ürítés

### Rendelés Folyamat
1. Termékek böngészése
2. Kosárba helyezés
3. Vásárlói adatok megadása
4. Fizetési mód kiválasztása
5. Rendelés leadása
6. Visszaigazolás

## 🔧 Fejlesztői Parancsok

### Backend
```bash
# Migrációk futtatása
php artisan migrate

# Seedek futtatása
php artisan db:seed

# Cache törlése
php artisan cache:clear
php artisan config:clear
php artisan route:clear
```

### Frontend
```bash
# Build production-re
npm run build

# Build watch módban
npm run watch

# Tesztek futtatása
npm test
```

## 📝 Jegyzet

Ez egy demo projekt oktatási célokra. Production környezetben javasolt:
- Környezeti változók biztonságos kezelése
- HTTPS használata
- Rate limiting
- Input validáció megerősítése
- Képfeltöltés saját szerverre
- Error tracking (pl. Sentry)
- Biztonsági mentések

## 📄 Licenc

MIT License

## 👨‍💻 Készítette

Full-stack webshop projekt - Laravel + Angular

---

⭐ Ha tetszik a projekt, adj neki egy csillagot! ⭐

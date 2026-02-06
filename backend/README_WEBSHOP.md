# Webshop Backend - Laravel REST API

## 🚀 Projekt Leírás

Ez egy teljes körű webshop backend rendszer Laravel 11 alapokon, amely REST API-t biztosít admin panel és vásárló frontend számára.

## ✨ Funkciók

### Autentikáció
- ✅ Laravel Sanctum Bearer token autentikáció
- ✅ Login/Logout admin felhasználóknak
- ✅ Védett API végpontok

### Dashboard
- ✅ Statisztikák: vásárlók, rendelések, bevétel
- ✅ Legutóbbi 5 rendelés megjelenítése
- ✅ Fizetési státuszok

### Vásárlók (CRUD)
- ✅ Lista, létrehozás, szerkesztés, törlés
- ✅ Validáció (név, email, város)
- ✅ Email egyediség ellenőrzés

### Termékek (CRUD)
- ✅ Teljes CRUD művelet
- ✅ Kategória kapcsolat (nullable)
- ✅ Ár és készlet kezelés
- ✅ Szűrés kategória és ár szerint

### Kategóriák (CRUD)
- ✅ Kategória kezelés
- ✅ Termékek számlálása kategóriánként

### Rendelések
- ✅ Rendelés létrehozás (vásárló frontend)
- ✅ Rendelés lista összetett adatokkal
- ✅ Szűrés név és dátum szerint
- ✅ Kapcsolatok: customer, items, payment, shipping

### Fizetések
- ✅ Fizetés rögzítése
- ✅ Többféle fizetési mód (card, cash, transfer)
- ✅ Státusz kezelés

## 🛠️ Technológiák

- **Laravel 11.x**
- **MySQL** adatbázis
- **Laravel Sanctum** - API autentikáció
- **RESTful API** architektúra

## 📦 Telepítés

### 1. Composer függőségek telepítése
```bash
cd backend
composer install
```

### 2. Környezeti változók beállítása
A `.env` fájl már be van állítva:
- Adatbázis: `webshop`
- Host: `127.0.0.1`
- Port: `3306`
- User: `root`
- Password: (üres)

### 3. Adatbázis létrehozása
MySQL-ben:
```sql
CREATE DATABASE webshop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 4. Migrációk futtatása
```bash
php artisan migrate
```

### 5. Adatbázis feltöltése tesztadatokkal
```bash
php artisan db:seed
```

Ez létrehozza:
- 2 admin felhasználót
- 8 kategóriát
- 8 termék példát

### 6. Szerver indítása
```bash
php artisan serve
```

A backend elérhető: **http://127.0.0.1:8000**

## 👤 Teszt Felhasználók

### Admin belépés:
- **Email:** admin@webshop.com
- **Jelszó:** password123

vagy

- **Email:** test@webshop.com
- **Jelszó:** test123

## 📚 API Dokumentáció

Részletes API dokumentáció: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

### API Base URL
```
http://127.0.0.1:8000/api
```

### Példa Login:
```bash
POST http://127.0.0.1:8000/api/login
Content-Type: application/json

{
  "email": "admin@webshop.com",
  "password": "password123"
}
```

### Példa védett endpoint hívás:
```bash
GET http://127.0.0.1:8000/api/dashboard
Authorization: Bearer YOUR_TOKEN_HERE
```

## 📁 Projekt Struktúra

```
backend/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       └── Api/
│   │           ├── AuthController.php
│   │           ├── DashboardController.php
│   │           ├── CustomerController.php
│   │           ├── ProductController.php
│   │           ├── OrderController.php
│   │           ├── CategoryController.php
│   │           └── PaymentController.php
│   │
│   └── Models/
│       ├── User.php
│       ├── Customer.php
│       ├── Category.php
│       ├── Product.php
│       ├── Order.php
│       ├── OrderItem.php
│       ├── Payment.php
│       └── Shipping.php
│
├── database/
│   ├── migrations/
│   │   ├── create_users_table.php
│   │   ├── create_customers_table.php
│   │   ├── create_categories_table.php
│   │   ├── create_products_table.php
│   │   ├── create_orders_table.php
│   │   ├── create_order_items_table.php
│   │   ├── create_payments_table.php
│   │   └── create_shippings_table.php
│   │
│   └── seeders/
│       ├── AdminUserSeeder.php
│       ├── CategorySeeder.php
│       └── ProductSeeder.php
│
├── routes/
│   └── api.php
│
├── config/
│   ├── cors.php
│   └── sanctum.php
│
└── .env
```

## 🔐 Biztonság

- ✅ Bearer token autentikáció
- ✅ Password hashing
- ✅ CORS konfiguráció
- ✅ Request validáció
- ✅ SQL injection védelem (Eloquent ORM)

## 🌐 CORS Beállítások

A CORS alapértelmezetten minden origin-t engedélyez (`allowed_origins => ['*']`).

**Production környezetben** ajánlott módosítani:
```php
// config/cors.php
'allowed_origins' => ['http://localhost:4200'], // Angular dev server
```

## 🧪 Tesztelési végpontok

### Public (vásárló) végpontok:
- `GET /api/products` - Termékek listája
- `GET /api/categories` - Kategóriák
- `POST /api/orders` - Rendelés leadása
- `POST /api/payments` - Fizetés

### Protected (admin) végpontok:
- `GET /api/dashboard` - Dashboard adatok
- `GET /api/customers` - Vásárlók listája
- `POST /api/customers` - Új vásárló
- `GET /api/admin/orders` - Rendelések admin nézetben

## 🐛 Hibaelhárítás

### "SQLSTATE[HY000] [1045] Access denied"
- Ellenőrizd a `.env` fájlban a DB_USERNAME és DB_PASSWORD értékeket

### "SQLSTATE[42S02]: Base table or view not found"
- Futtasd: `php artisan migrate`

### "Unauthenticated" hiba
- Ellenőrizd, hogy a Bearer token a header-ben van-e
- Format: `Authorization: Bearer {token}`

### CORS hiba
- Ellenőrizd a `config/cors.php` fájlt
- Győződj meg róla, hogy a middleware be van kapcsolva

## 📝 Következő lépések

1. ✅ Backend elkészült!
2. ⏳ Angular frontend fejlesztés
3. ⏳ Admin panel (Angular Material)
4. ⏳ Vásárló frontend
5. ⏳ Production deploy

## 📄 Licenc

Ez a projekt oktatási célokra készült.

## 👨‍💻 Készítette

Webshop projekt - Laravel REST API Backend

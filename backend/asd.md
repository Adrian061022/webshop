Webshop Felhasználói Frontend – Angular

Cél
- Vásárló böngészi a termékeket
- Kosárba tesz termékeket
- Megadja adatait (név, email, város)
- Fizetési folyamat
- Rendelés leadása

Projektstruktúra (frontend)
src/
└─ app/
   ├─ core/
   │   ├─ api.service.ts        # API hívások
   │   ├─ cart.service.ts       # Kosár logika
   │   ├─ models/
   │   │   ├─ product.model.ts
   │   │   ├─ order.model.ts
   │   │   └─ customer.model.ts
   │   └─ auth.service.ts       # opcionális (ha login is lesz)
   │
   ├─ pages/
   │   ├─ home/
   │   │   ├─ home.component.ts
   │   │   └─ home.component.html
   │   │
   │   ├─ product-list/
   │   │   ├─ product-list.component.ts
   │   │   └─ product-list.component.html
   │   │
   │   ├─ product-detail/
   │   │   ├─ product-detail.component.ts
   │   │   └─ product-detail.component.html
   │   │
   │   ├─ cart/
   │   │   ├─ cart.component.ts
   │   │   └─ cart.component.html
   │   │
   │   ├─ checkout/
   │   │   ├─ checkout.component.ts
   │   │   └─ checkout.component.html
   │   │
   │   └─ order-confirmation/
   │       ├─ order-confirmation.component.ts
   │       └─ order-confirmation.component.html
   │
   ├─ shared/
   │   ├─ navbar/
   │   ├─ footer/
   │   └─ toast/
   │
   └─ app-routing.module.ts

Funkciók

1. Terméklista oldal
- Lista minden termékről (card vagy grid)
- Információ: név, ár, kategória
- „Kosárba tesz” gomb minden termékhez
- Kategória szűrő dropdown
- Ár szerinti szűrés opcionális

2. Termék részletek oldal
- Termék nagyobb kép + részletes info
- „Kosárba tesz” gomb + mennyiség választó
- Ajánlott termékek (opcionális)

3. Kosár oldal
- Lista a kosárban lévő termékekről:
  - Termék név
  - Mennyiség
  - Egységár
  - Összeg
- Módosítás:
  - Mennyiség változtatása
  - Termék törlése
- Összesített ár
- „Fizetés” gomb

4. Fizetés / Checkout oldal
- Vásárló űrlap:
  - Név
  - Email
  - Város
- Összeg összesítve
- Fizetés gomb → POST /api/orders + POST /api/payments
- Sikeres fizetés → Order confirmation oldal

5. Rendelés visszaigazolás
- Köszönő oldal
- Rendelés azonosító
- Összesített ár
- Rendelés dátuma

Szolgáltatások (Services)
- CartService
  - Kosár logika: termék hozzáadása, mennyiség módosítása, törlés
  - Kosár mentése localStorage-ban
- ApiService
  - GET /api/products → terméklista
  - GET /api/products/:id → termék részletek
  - POST /api/orders → rendelés leadása
  - POST /api/payments → fizetés
- ToastService
  - Üzenetek siker/hiba esetén

Design és UX
- Navigációs sáv:
  - Logo
  - Termékek
  - Kosár
- Kosár ikon a navbar-on, termékek számával
- Reszponzív grid minden termék oldalon
- Loading spinner API hívásokhoz
- Hibakezelés: toast üzenet a kosárhoz és fizetéshez
- Egységes színpaletta, modern webshop kinézet

---

Komplex Webshop Admin Rendszer
Angular + Laravel – TELJES feladat

Feladat célja
- Készíts egy webshop admin felületet, amely a megadott adatbázisra épül.
- A rendszer Laravel REST API backendből és Angular frontendből áll,
- Bearer tokenes hitelesítéssel, CRUD műveletekkel, dashboarddal és reszponzív designnal.

Kötelező technológiák
Backend:
- Laravel 10+
- MySQL
- REST API
- Bearer token autentikáció (Sanctum vagy JWT)

Frontend:
- Angular 15+
- Angular Material vagy Bootstrap
- HTTP Interceptor
- Reactive Forms

1. Autentikáció (kötelező)
Backend:
- users tábla admin felhasználók számára
- Végpontok:
  - POST /api/login
  - POST /api/logout
- Sikeres belépéskor Bearer token visszaadása
- Minden további végpont auth middleware-rel védett

Frontend:
- Login oldal
- Token mentése localStorage-be
- HTTP interceptor:
  Authorization: Bearer <token>
- Kijelentkezés gomb (token törlés)

2. Dashboard (KÖTELEZŐ)
Backend:
- GET /api/dashboard
- Visszaadandó adatok:
  - regisztrált vásárlók száma
  - rendelések száma
  - teljes bevétel (payments.amount összeg)
  - legutóbbi 5 rendelés:
    - rendelés ID
    - vásárló neve (ha nincs: „Ismeretlen vásárló”)
    - dátum
    - fizetett / nem fizetett státusz

Frontend:
- Dashboard oldal:
  - 4 statisztikai kártya
  - Lista az utolsó 5 rendelésről
  - Státusz jelölések: Fizetve / Nincs fizetés
- Responsive megjelenés kötelező

3. Vásárlók (Customers) – TELJES CRUD
Backend:
- GET /api/customers
- GET /api/customers/{id}
- POST /api/customers
- PUT /api/customers/{id}
- DELETE /api/customers/{id}
- Validáció:
  - name: kötelező
  - email: kötelező, egyedi
  - city: opcionális

Frontend:
- Customers lista:
  - Táblázat: Név, Email, Város, Műveletek
  - Új vásárló felvétele
  - Szerkesztés
  - Törlés (megerősítéssel)

4. Termékek – TELJES CRUD + Design
Backend:
- GET /api/products
- POST /api/products
- PUT /api/products/{id}
- DELETE /api/products/{id}
- Kapcsolatok: category opcionális (NULL kezelése kötelező)

Frontend:
- Products oldal:
  - Card alapú megjelenítés
  - Kategória szűrő
  - Ár formázása (pl. 300 000 Ft)
  - Responsive grid

5. Rendelések megjelenítése (READ)
Backend:
- GET /api/orders
- A válasz tartalmazza:
  - order_id
  - order_date
  - customer neve (LEFT JOIN)
  - rendelt termékek száma
  - rendelés összértéke
  - fizetési státusz
  - szállítási státusz
- Hibás kapcsolatok kezelése kötelező:
  - nem létező customer
  - nem létező order_items
  - payment / shipping order nélkül

Frontend:
- Orders lista:
  - Szűrés név és dátum alapján
  - Státusz jelölések: Fizetve / Nem fizetve, Kiszállítva / Nincs szállítás

Design és UX (KÖTELEZŐ)
- Navigációs menü: Dashboard, Customers, Products, Orders, Logout
- Egységes színpaletta
- Loading spinner API hívásoknál
- Hibakezelés (toast / alert)
- Mobilbarát megjelenés

Jogosultságkezelés (kötelező)
- Angular Auth Guard
- Nem bejelentkezett felhasználó csak login oldalt érheti el
- Backend oldalon middleware védelem



//BEMUTATÁS


Készíts egy 30 diás angol nyelvű prezentációt, amit az alkalmazással párhuzamosan elő kell adni.. 



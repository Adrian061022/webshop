# 🛒 Webshop Frontend - Angular 18

Modern, reszponzív Angular webshop alkalmazás Laravel REST API backend-del.

## 📋 Áttekintés

Ez a projekt egy teljes körű e-commerce alkalmazás frontend része, amely Angular 18-ban készült standalone komponensekkel. A rendszer két fő részből áll:
- **Vásárlói felület**: Termék böngészés, kosár kezelés, rendelés leadás
- **Admin panel**: Termékek, vásárlók és rendelések kezelése

## 🚀 Funkciók

### Vásárlói Oldal
- ✅ Főoldal featured termékekkel és kategóriákkal
- ✅ Termék lista kategória és ár szerinti szűréssel
- ✅ Termék részletek mennyiség választóval
- ✅ Kosár kezelés (hozzáadás, módosítás, törlés)
- ✅ Pénztár folyamat reaktív form validációval
- ✅ Rendelés visszaigazolás részletes információkkal
- ✅ LocalStorage-alapú kosár perzisztencia

### Admin Panel
- ✅ Biztonságos bejelentkezés Bearer token autentikációval
- ✅ Dashboard statisztikákkal (vásárlók, rendelések, bevétel)
- ✅ Vásárlók CRUD kezelése (létrehozás, olvasás, frissítés, törlés)
- ✅ Termékek CRUD kezelése kategóriákkal
- ✅ Rendelések megtekintése szűrési lehetőségekkel
- ✅ Részletes rendelés információk modal ablakban

## 🛠️ Technológiai Stack

- **Framework**: Angular 18+ (Standalone Components)
- **Language**: TypeScript 5.5+
- **Styling**: Pure CSS (Grid, Flexbox, CSS Variables)
- **State Management**: RxJS BehaviorSubject
- **Forms**: Reactive Forms (FormBuilder, Validators)
- **HTTP**: HttpClient with Interceptors
- **Routing**: Angular Router with Guards
- **Storage**: LocalStorage API

## 📁 Projekt Struktúra

```
frontend/
├── src/
│   ├── app/
│   │   ├── core/                    # Core funkciók
│   │   │   ├── models/             # TypeScript interfészek
│   │   │   │   └── index.ts        # Product, Order, Customer, stb.
│   │   │   ├── services/           # Szolgáltatások
│   │   │   │   ├── api.service.ts  # HTTP API hívások
│   │   │   │   ├── auth.service.ts # Autentikáció kezelés
│   │   │   │   └── cart.service.ts # Kosár állapot kezelés
│   │   │   ├── guards/             # Route guards
│   │   │   │   └── auth.guard.ts   # Admin route védelem
│   │   │   └── interceptors/       # HTTP interceptors
│   │   │       └── auth.interceptor.ts # Bearer token hozzáadás
│   │   │
│   │   ├── shared/                 # Megosztott komponensek
│   │   │   └── navbar/            # Navigációs sáv
│   │   │
│   │   ├── pages/                  # Oldal komponensek
│   │   │   ├── home/              # Főoldal
│   │   │   ├── product-list/      # Termék lista
│   │   │   ├── product-detail/    # Termék részletek
│   │   │   ├── cart/              # Kosár
│   │   │   ├── checkout/          # Pénztár
│   │   │   ├── order-confirmation/ # Rendelés visszaigazolás
│   │   │   └── admin/             # Admin komponensek
│   │   │       ├── login/         # Admin bejelentkezés
│   │   │       ├── dashboard/     # Admin dashboard
│   │   │       ├── customers/     # Vásárlók kezelése
│   │   │       ├── products/      # Termékek kezelése
│   │   │       └── orders/        # Rendelések kezelése
│   │   │
│   │   ├── app.component.ts       # Root komponens
│   │   ├── app.config.ts          # App konfiguráció
│   │   └── app.routes.ts          # Route definíciók
│   │
│   ├── styles.css                  # Globális stílusok
│   └── index.html                  # HTML entry point
│
├── package.json                    # NPM dependencies
├── angular.json                    # Angular CLI konfig
├── tsconfig.json                   # TypeScript konfig
└── README.md                       # Ez a fájl
```

## 🔧 Telepítés és Indítás

### 1. Előfeltételek
- Node.js 18+ és npm telepítve
- Laravel backend futnia kell: `http://127.0.0.1:8000`

### 2. Függőségek telepítése
```powershell
cd c:\xampp\htdocs\webshop\frontend
npm install
```

### 3. Fejlesztői szerver indítása
```powershell
ng serve
```
vagy
```powershell
npm start
```

Az alkalmazás elérhető lesz: `http://localhost:4200`

### 4. Produkciós build
```powershell
ng build --configuration production
```
A build fájlok a `dist/frontend/` mappában lesznek.

## 🔐 Autentikáció

### Admin Bejelentkezés
- **URL**: `http://localhost:4200/admin/login`
- **Teszt Fiók**:
  - Email: `admin@webshop.com`
  - Jelszó: `password123`

### Token Kezelés
- Bearer token automatikusan hozzáadódik minden API kéréshez az `auth.interceptor` révén
- Token tárolása: `localStorage.token`
- Automatikus redirect ha nincs token és védett oldalt próbál elérni

## 🛣️ Route Struktúra

### Publikus Route-ok (Vásárlói)
| URL | Komponens | Leírás |
|-----|-----------|--------|
| `/` | HomeComponent | Főoldal |
| `/products` | ProductListComponent | Termék lista |
| `/products/:id` | ProductDetailComponent | Termék részletek |
| `/cart` | CartComponent | Kosár |
| `/checkout` | CheckoutComponent | Pénztár |
| `/order-confirmation/:id` | OrderConfirmationComponent | Rendelés vissza |

### Admin Route-ok (Védett)
| URL | Komponens | Leírás |
|-----|-----------|--------|
| `/admin/login` | LoginComponent | Bejelentkezés |
| `/admin/dashboard` | DashboardComponent | Dashboard |
| `/admin/customers` | CustomersComponent | Vásárlók |
| `/admin/products` | ProductsComponent | Termékek |
| `/admin/orders` | OrdersComponent | Rendelések |

## 📡 API Integráció

Az `api.service.ts` kezeli az összes backend kommunikációt:

```typescript
// Példa használat komponensből
constructor(private apiService: ApiService) {}

ngOnInit() {
  this.apiService.getProducts().subscribe(products => {
    this.products = products;
  });
}
```

### API Endpoints (Backend: http://127.0.0.1:8000/api)

**Publikus:**
- `GET /products` - Termékek listája
- `GET /products/{id}` - Termék részletek
- `GET /categories` - Kategóriák
- `POST /orders` - Rendelés létrehozás
- `POST /payments` - Fizetés létrehozás

**Védett (Bearer token szükséges):**
- `POST /login` - Bejelentkezés
- `POST /logout` - Kijelentkezés
- `GET /dashboard` - Dashboard adatok
- `GET /customers` - Vásárlók listája
- `POST /customers` - Vásárló létrehozás
- `PUT /customers/{id}` - Vásárló frissítés
- `DELETE /customers/{id}` - Vásárló törlés
- (Hasonlóan termékekhez és rendelésekhez)

## 🎨 Stílusok

### Globális CSS Változók
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --success-color: #27ae60;
  --danger-color: #e74c3c;
  --text-color: #2c3e50;
  --border-color: #e0e0e0;
}
```

### Komponens Specifikus Stílusok
Minden komponensnek saját CSS fájlja van:
- Scoped styling (ViewEncapsulation.Emulated - default)
- BEM naming convention használata ajánlott
- Mobile-first responsive design

## 🔄 State Management

### Cart Service (RxJS BehaviorSubject)
```typescript
// Kosár állapot figyelése
cartService.cart$.subscribe(items => {
  console.log('Kosár frissült:', items);
});

// Kosár műveletek
cartService.addToCart(product, quantity);
cartService.updateQuantity(productId, newQuantity);
cartService.removeFromCart(productId);
cartService.clearCart();
```

### Auth Service
```typescript
// Bejelentkezés
authService.login(email, password).subscribe(response => {
  // Automatikusan tárolja a tokent
  router.navigate(['/admin/dashboard']);
});

// Kijelentkezés
authService.logout();

// Felhasználó figyelése
authService.currentUser$.subscribe(user => {
  console.log('Current user:', user);
});
```

## 🧪 Tesztelés

### Unit tesztek futtatása
```powershell
ng test
```

### E2E tesztek futtatása
```powershell
ng e2e
```

## 📱 Responsive Design

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

Minden komponens fully responsive:
- CSS Grid és Flexbox layout
- Mobile-first megközelítés
- Touch-friendly gombok és linkek

## ⚡ Teljesítmény Optimalizáció

- **Lazy Loading**: Route-okhoz lazy loading használata
- **Standalone Components**: Kisebb bundle méret
- **OnPush Change Detection**: Ahol lehetséges (TODO)
- **Image Optimization**: Responsive képek (TODO)
- **Tree Shaking**: Automatikus unused code eltávolítás

## 🐛 Hibakeresés

### Common Issues

**1. Backend kapcsolódási hiba**
- Ellenőrizd, hogy a Laravel szerver fut: `http://127.0.0.1:8000`
- Ellenőrizd a CORS beállításokat a backend oldalon

**2. Token hiba**
- Töröld a localStorage-t: `localStorage.clear()`
- Jelentkezz be újra

**3. Compile hibák**
- Futtasd: `npm install`
- Töröld a `node_modules` és `.angular` mappákat, majd telepítsd újra

## 📝 TODO / Továbbfejlesztési Lehetőségek

- [ ] Termék képek feltöltése fájlból (jelenleg csak URL)
- [ ] Advanced szűrés és rendezés (ár, név, dátum szerint)
- [ ] Pagination a nagy listákhoz
- [ ] Toast notifications (success, error messages)
- [ ] Loading skeleton screens
- [ ] PWA support (Service Workers)
- [ ] Internationalization (i18n)
- [ ] Dark mode támogatás
- [ ] Unit és E2E tesztek írása
- [ ] Accessibility (ARIA labels, keyboard navigation)
- [ ] Order status update az admin panelben
- [ ] Export funkció (CSV, PDF)
- [ ] Email notifications
- [ ] Wishlist funkció

## 👥 Közreműködés

1. Fork-old a projektet
2. Hozz létre egy feature branch-et (`git checkout -b feature/AmazingFeature`)
3. Commit-old a változásokat (`git commit -m 'Add some AmazingFeature'`)
4. Push-old a branch-re (`git push origin feature/AmazingFeature`)
5. Nyiss egy Pull Request-et

## 📄 Licensz

Ez a projekt oktatási célokra készült.

## 🤝 Support

Ha kérdésed van vagy problémába ütközöl:
1. Ellenőrizd a [Common Issues](#-hibakeresés) szekciót
2. Nézd át a backend API dokumentációt: `backend/API_DOCUMENTATION.md`
3. Ellenőrizd a browser console-t hibákért

---

**Készítette**: AI Assistant  
**Utolsó frissítés**: 2026. február 6.  
**Verzió**: 1.0.0

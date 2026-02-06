# Webshop Backend API Dokumentáció

## Base URL
```
http://127.0.0.1:8000/api
```

## Autentikáció

### 1. Login (Admin)
**POST** `/login`

**Request Body:**
```json
{
  "email": "admin@webshop.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "1|xxxxx...",
  "token_type": "Bearer",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@webshop.com"
  }
}
```

**Teszt felhasználók:**
- Email: `admin@webshop.com` / Jelszó: `password123`
- Email: `test@webshop.com` / Jelszó: `test123`

### 2. Logout
**POST** `/logout`
*Authentikáció szükséges*

**Headers:**
```
Authorization: Bearer {token}
```

### 3. Get Current User
**GET** `/user`
*Authentikáció szükséges*

---

## Public Endpoints (Vásárló Frontend)

### Products

#### Get All Products
**GET** `/products`

**Query Parameters:**
- `category_id` (optional) - Szűrés kategória szerint
- `min_price` (optional) - Minimum ár
- `max_price` (optional) - Maximum ár

**Response:**
```json
[
  {
    "id": 1,
    "name": "Samsung Galaxy S23",
    "description": "Okostelefon 128GB tárhellyel",
    "price": "299990.00",
    "stock": 15,
    "category_id": 1,
    "image_url": "https://via.placeholder.com/300x300?text=Samsung+S23",
    "category": {
      "id": 1,
      "name": "Elektronika"
    }
  }
]
```

#### Get Single Product
**GET** `/products/{id}`

### Categories

#### Get All Categories
**GET** `/categories`

**Response:**
```json
[
  {
    "id": 1,
    "name": "Elektronika",
    "products_count": 5
  }
]
```

### Orders

#### Create Order
**POST** `/orders`

**Request Body:**
```json
{
  "customer": {
    "name": "Kiss János",
    "email": "kiss.janos@example.com",
    "city": "Budapest"
  },
  "items": [
    {
      "product_id": 1,
      "quantity": 2,
      "price": 299990
    },
    {
      "product_id": 4,
      "quantity": 1,
      "price": 4990
    }
  ]
}
```

**Response:**
```json
{
  "id": 1,
  "customer_id": 1,
  "total_amount": "604970.00",
  "status": "pending",
  "created_at": "2026-02-06T10:30:00.000000Z",
  "customer": {
    "id": 1,
    "name": "Kiss János",
    "email": "kiss.janos@example.com",
    "city": "Budapest"
  },
  "order_items": [...]
}
```

### Payments

#### Create Payment
**POST** `/payments`

**Request Body:**
```json
{
  "order_id": 1,
  "amount": 604970,
  "payment_method": "card"
}
```

**Payment Methods:**
- `card` - Bankkártya
- `cash` - Készpénz
- `transfer` - Átutalás

**Response:**
```json
{
  "id": 1,
  "order_id": 1,
  "amount": "604970.00",
  "payment_method": "card",
  "status": "completed",
  "paid_at": "2026-02-06T10:35:00.000000Z",
  "order": {...}
}
```

---

## Protected Endpoints (Admin Panel)

*Minden védett endpoint-hoz szükséges a Bearer token a header-ben:*
```
Authorization: Bearer {token}
```

### Dashboard

#### Get Dashboard Stats
**GET** `/dashboard`

**Response:**
```json
{
  "total_customers": 10,
  "total_orders": 25,
  "total_revenue": "1250000.00",
  "latest_orders": [
    {
      "order_id": 5,
      "customer_name": "Kiss János",
      "order_date": "2026-02-06 10:30:00",
      "total_amount": "299990.00",
      "payment_status": "completed",
      "is_paid": true
    }
  ]
}
```

### Customers

#### Get All Customers
**GET** `/customers`

#### Get Single Customer
**GET** `/customers/{id}`

#### Create Customer
**POST** `/customers`

**Request Body:**
```json
{
  "name": "Nagy Péter",
  "email": "nagy.peter@example.com",
  "city": "Debrecen"
}
```

#### Update Customer
**PUT** `/customers/{id}`

**Request Body:**
```json
{
  "name": "Nagy Péter",
  "email": "nagy.peter@example.com",
  "city": "Szeged"
}
```

#### Delete Customer
**DELETE** `/customers/{id}`

### Products (Admin)

#### Create Product
**POST** `/admin/products`

**Request Body:**
```json
{
  "name": "Új termék",
  "description": "Termék leírása",
  "price": 15990,
  "stock": 20,
  "category_id": 1,
  "image_url": "https://example.com/image.jpg"
}
```

#### Update Product
**PUT** `/admin/products/{id}`

#### Delete Product
**DELETE** `/admin/products/{id}`

### Categories (Admin)

#### Create Category
**POST** `/admin/categories`

**Request Body:**
```json
{
  "name": "Új kategória"
}
```

#### Get Single Category
**GET** `/admin/categories/{id}`

#### Update Category
**PUT** `/admin/categories/{id}`

#### Delete Category
**DELETE** `/admin/categories/{id}`

### Orders (Admin)

#### Get All Orders
**GET** `/admin/orders`

**Query Parameters:**
- `customer_name` (optional) - Szűrés vásárló név szerint
- `date` (optional) - Szűrés dátum szerint (YYYY-MM-DD)

**Response:**
```json
[
  {
    "order_id": 1,
    "order_date": "2026-02-06 10:30:00",
    "customer_name": "Kiss János",
    "customer_email": "kiss.janos@example.com",
    "items_count": 3,
    "total_amount": "604970.00",
    "payment_status": "completed",
    "is_paid": true,
    "shipping_status": "pending",
    "is_shipped": false,
    "status": "processing"
  }
]
```

#### Get Single Order
**GET** `/admin/orders/{id}`

#### Update Order Status
**PUT** `/admin/orders/{id}`

**Request Body:**
```json
{
  "status": "completed"
}
```

**Order Status Values:**
- `pending` - Függőben
- `processing` - Feldolgozás alatt
- `completed` - Teljesítve
- `cancelled` - Törölve

#### Delete Order
**DELETE** `/admin/orders/{id}`

### Payments

#### Get Payment by Order ID
**GET** `/payments/order/{orderId}`

---

## Error Responses

### Validation Error (422)
```json
{
  "message": "The given data was invalid.",
  "errors": {
    "email": [
      "The email field is required."
    ]
  }
}
```

### Unauthorized (401)
```json
{
  "message": "Unauthenticated."
}
```

### Not Found (404)
```json
{
  "message": "No query results for model [App\\Models\\Product] 999"
}
```

### Server Error (500)
```json
{
  "error": "Order creation failed",
  "message": "..."
}
```

---

## Tesztelés Postman-nel vagy cURL-lel

### Login példa:
```bash
curl -X POST http://127.0.0.1:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@webshop.com",
    "password": "password123"
  }'
```

### Protected endpoint hívás példa:
```bash
curl -X GET http://127.0.0.1:8000/api/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Adatbázis Struktúra

### Táblák:
- **users** - Admin felhasználók
- **customers** - Vásárlók
- **categories** - Termék kategóriák
- **products** - Termékek
- **orders** - Rendelések
- **order_items** - Rendelés tételek
- **payments** - Fizetések
- **shippings** - Szállítások
- **personal_access_tokens** - API tokenek (Sanctum)

---

## Következő lépések (Angular Frontend)

A backend elkészült! Most már elkezdheted az Angular frontend fejlesztését:

1. Angular projekt létrehozása
2. API service létrehozása
3. HTTP Interceptor a Bearer token kezeléséhez
4. Komponensek létrehozása (dashboard, products, customers, orders)
5. Angular Material vagy Bootstrap integráció
6. Routing és Auth Guard beállítása

A backend a következő címen fut: **http://127.0.0.1:8000**

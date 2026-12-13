# 🍔 Quick Bite – Online Food Delivery Web Application

Quick Bite is a full-stack, multi-vendor food ordering and delivery platform built on the **MERN stack** (MongoDB, Express.js, React, Node.js). It brings **customers**, **shop owners** and **delivery partners** together in one location-aware application, from browsing a menu to OTP-verified delivery.

> Developed as a Web Development-II (CA222B) project for the Master of Computer Application programme.

---

## ✨ Features

### For everyone
- Sign up / sign in with e-mail and password, or with **Google** (Firebase Authentication)
- Role selection at registration: **Customer**, **Shop Owner** or **Delivery Partner**
- **Forgot password** using a 4-digit OTP sent by e-mail (valid for 5 minutes)
- Secure sessions: JWT stored in an HTTP-only cookie (7 days), bcrypt-hashed passwords
- Role-based dashboards and protected routes

### Customer
- Shops and food items automatically shown for the **city detected from your location**
- Filter by category (Snacks, Pizza, Burger, South Indian, Chinese, …) and search items
- Cart with live quantity and total updates (Redux Toolkit)
- Checkout with an **interactive map** (Leaflet + OpenStreetMap): type an address, use current location, or drag the marker
- Cash on delivery / online payment option, delivery fee free above ₹500 (otherwise ₹40)
- Orders containing items from **multiple shops** are split into one shop order per shop
- Order history and **delivery tracking** map

### Shop Owner
- Create and edit a shop (name, address, image)
- Add, edit and delete food items with category, price, veg / non-veg type and image
- View incoming orders and update their status: *pending → preparing → out of delivery*

### Delivery Partner
- Live location is stored on the server
- When an order goes out for delivery, partners within **5 km** are found with a MongoDB `2dsphere` geospatial query and the assignment is broadcast to the free ones
- First partner to accept gets the order; route shown on a map
- Delivery is completed using an **OTP e-mailed to the customer**

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| Front end | React 19, Vite, Tailwind CSS 4, Redux Toolkit, React Router 7, Axios, Leaflet / React-Leaflet, React Icons |
| Back end | Node.js (ES modules), Express 5, Mongoose, JSON Web Token, bcryptjs, cookie-parser, CORS, Multer |
| Database | MongoDB (with `2dsphere` index on user location) |
| Services | Firebase Authentication (Google sign-in), Cloudinary (image storage), Nodemailer + Gmail SMTP (OTP mail), Geoapify (geocoding), OpenStreetMap (map tiles) |

---

## 🏗️ Architecture

```
React SPA (Vite)  ──HTTPS/JSON + cookie──▶  Express REST API  ──Mongoose──▶  MongoDB
      │                                           │
      ├── Firebase (Google sign-in)               ├── Cloudinary (images)
      └── Geoapify / OpenStreetMap                └── Gmail SMTP (OTP e-mails)
```

### Project structure

```
Quick-Bite/
├── backend/
│   ├── config/         db.js                     # MongoDB connection
│   ├── controllers/    auth, user, shop, item, order
│   ├── middlewares/    isAuth.js, multer.js
│   ├── models/         user, shop, item, order, deliveryAssignment
│   ├── routes/         auth, user, shop, item, order
│   ├── utils/          token.js, mail.js, cloudinary.js
│   └── index.js        # server entry point
└── frontend/
    └── src/
        ├── components/ # Nav, FoodCard, dashboards, order cards …
        ├── hooks/      # useGetCity, useGetMyShop, useUpdateLocation …
        ├── pages/      # SignIn, SignUp, CheckOut, Shop, MyOrders …
        ├── redux/      # store, userSlice, ownerSlice, mapSlice
        ├── App.jsx     # routes and route guards
        └── main.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS) and npm
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- Accounts / keys for: Cloudinary, Firebase (Google sign-in enabled), Geoapify, and a Gmail account with an [app password](https://support.google.com/accounts/answer/185833)

### 1. Clone the repository
```bash
git clone https://github.com/Student-Deepak/Quick-Bite.git
cd Quick-Bite
```

### 2. Configure environment variables

**`backend/.env`**
```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=a_long_random_secret
EMAIL=your_gmail_address
PASS=your_gmail_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**`frontend/.env`**
```env
VITE_FIREBASE_APIKEY=your_firebase_web_api_key
VITE_GEOAPIKEY=your_geoapify_api_key
```

> ⚠️ Never commit `.env` files. Make sure they are listed in `.gitignore`, and rotate any key that was ever pushed to a public repository.

The front end also reads its Firebase project settings from `frontend/src/firebase.js` — replace them with your own Firebase project's values.

### 3. Run the back end
```bash
cd backend
npm install
npm run dev        # http://localhost:8000
```

### 4. Run the front end
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

Open **http://localhost:5173**, allow location access, and sign up. To try the whole flow, register three accounts (customer, owner, delivery partner) and use them in separate browser sessions.

> The API base URL is set in `frontend/src/App.jsx` (`serverUrl`) and the CORS origin in `backend/index.js`. Change both if you use different ports.

---

## 📡 API Overview

All routes except `/api/auth/*` require the session cookie.

| Area | Endpoints |
|------|-----------|
| Auth | `POST /api/auth/signup`, `signin`, `send-otp`, `verify-otp`, `reset-password`, `google-auth`; `GET /api/auth/signout` |
| User | `GET /api/user/current`, `POST /api/user/update-location` |
| Shop | `POST /api/shop/create-edit`, `GET /api/shop/get-my`, `GET /api/shop/get-by-city/:city` |
| Item | `POST /api/item/add-item`, `POST /api/item/edit-item/:itemId`, `GET /api/item/get-by-id/:itemId`, `delete/:itemId`, `get-by-city/:city`, `get-by-shop/:shopId`, `search-items` |
| Order | `POST /api/order/place-order`, `GET my-orders`, `POST update_status/:orderId/:shopId`, `GET get-assignments`, `GET accept-order/:assignmentId`, `GET get-current-order`, `GET get-order-by-id/:orderId`, `POST send-delivery-otp`, `POST verify-delivery-otp` |

---

## 🗄️ Data Model

- **User** – name, email, password hash, mobile, role (`user` / `owner` / `deliveryBoy`), OTP fields, GeoJSON `location`
- **Shop** – name, image, city, state, address, owner, items
- **Item** – name, image, category, price, veg / non-veg, rating, shop
- **Order** – customer, payment method, delivery address (text + coordinates), total, embedded **shopOrders** (per-shop status, items, delivery OTP, assigned partner)
- **DeliveryAssignment** – order, shop, broadcast list, assigned partner, status

---

## 📸 Screenshots

<!-- Add your screenshots to a /screenshots folder and update the paths below -->
| Home | Checkout | Tracking |
|------|----------|----------|
| ![Home](screenshots/home.png) | ![Checkout](screenshots/checkout.png) | ![Tracking](screenshots/tracking.png) |

---

## 🗺️ Roadmap

- [ ] Online payment gateway (Razorpay / Stripe)
- [ ] Real-time updates and live tracking with Socket.IO
- [ ] Ratings and reviews
- [ ] Push / SMS notifications
- [ ] Admin panel and analytics
- [ ] Coupons, saved addresses, order cancellation
- [ ] Input validation, rate limiting and automated tests

---

## 👤 Author

**Deepak** – [@Student-Deepak](https://github.com/Student-Deepak)

If you find this project useful, consider giving it a ⭐!

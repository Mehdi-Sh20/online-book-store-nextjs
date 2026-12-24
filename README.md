# 🛒 Online Book Store App

## Description

A modern e-commerce bookstore app built with **Next.js**.

This project was developed exclusively for learning and educational purposes. It is inspired by modern e-commerce bookstore designs and has no affiliation with, or connection to, any real website, company or commercial service.

Book-cover images are unofficial illustrations and are not the original published covers.

**Design theme:** "Magic Blue Stone"

---

## 🔷🔹 Project Overview

**Tech Stack:** Next.js 16.2.2, React 19.2.4, TypeScript 5.9.3, Tailwind CSS 3.4.19, JSON Server and React Hot Toast 2.6.0.

A modern e-commerce bookstore application featuring a dynamic shopping cart, book ratings (UI), search functionality and cookie-based user authentication, built with Next.js and Tailwind CSS.

---

### 🔹 Live Demo
Watch the Bookstore App demonstration on YouTube:
[▶️ Watch the Bookstore App Demo](https://youtu.be/RlK834wMtcI)

---

### ⚡ Features

- **Product Display:** Grid listing with images, titles, authors, narrators and prices.
- **Image Fallback:** Displays a fallback image when the original book image fails to load.
- **Shopping Cart:** Add and remove items, adjust quantities and receive toast notifications.
- **Authentication:** Educational email and password login using mock user records stored in JSON Server.
- **Cookie-Based Sessions:** Next.js Server Actions handle login and logout, while HTTP-only cookies store session information.
- **Protected Dashboard:** Server-side authentication checks protect dashboard pages.
- **Responsive UI:** Responsive layouts for desktop, tablet and mobile using Tailwind CSS.
- **Star Ratings:** Visual-only star rating display (not user-submitted reviews).
- **Discounts:** Quantity-based discounts displayed using percentage discount tables.
- **Theming & Styling:** Custom Tailwind CSS colours, fonts, backgrounds and gradients.
- **Performance & SEO:** Uses Next.js image optimisation, responsive image loading, lazy loading, server-side rendering and page metadata to improve loading performance and support search engine optimisation.
- **LocalStorage:** Shopping cart persistence using browser local storage.

---

### 🔹 Getting Started

#### **Prerequisites**

- Node.js
- npm
- Git

#### **1. Clone the Repository**

```bash
git clone https://github.com/Mehdi-Sh20/online-book-store-nextjs.git
cd online-book-store-nextjs
```

#### **2. Install Dependencies**

```bash
npm install
```

#### **3. Start JSON Server (Mock API)**

Open a terminal in the project directory and run:

```bash
npx json-server --watch _data/db.json --port 3001
```

#### **4. Start the Next.js Development Server**

Open a second terminal in the project directory and run:

```bash
npm run dev
```

**Application URLs:**

- Frontend: [http://localhost:3000/home](http://localhost:3000/home)
- Mock API: [http://localhost:3001](http://localhost:3001)

---

### 🔹 Folder Structure

```text
online-book-store-nextjs/
│
├── _data/             # JSON Server database
├── public/            # Website assets and screenshots
├── src/               # Application source code
│   ├── app/           # Pages, layouts and server actions
│   ├── components/    # Reusable UI components
│   ├── Context/       # React Context API
│   └── utils/         # Helper functions and utilities
│
├── middleware.ts      # Middleware testing and experimentation
├── package.json
├── next.config.ts
└── tailwind.config.ts
```

*The structure above shows only the main project folders and configuration files. All other folders and files are contained within their respective directories and have been omitted to keep the overview concise.*

---

### 🛠 Tech & Tools

- **Framework:** Next.js and React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Context API
- **HTTP Requests:** Axios
- **UI:** React Hot Toast, React Icons, React Range
- **Pagination:** react-paginate
- **Server:** JSON Server (mock API)
- **Authentication:** Next.js Server Actions and HTTP-only session cookies

---

### ⚙️ Scripts

```bash
npm run dev    # Start development server
npm run build  # Build application for production
npm run start  # Start production server
npm run lint   # Run ESLint checks
```

---

### 🔹 Components & Utilities

- **AddToCartStoreItems** – Shopping cart actions with toast notifications.
- **ProductItem** – Product display.
- **RatingDisplay** – Full and half-star ratings (UI).
- **ToastProps** – Toast notifications.
- **ContextProvider** – Shared cart context and functionality.
- **Table** – Discount information display.
- **TickSign** – UI checkmark.
- **bookBackgrounds** – Dynamic book backgrounds and gradients.
- **formatCurrency** – GBP currency formatting.
- **AuthWrapper** – Server-side authentication check for protected pages.
- **SessionCookies** – Creates, retrieves and deletes session cookies.

---

### 🔐 Middleware (Educational Use)

Middleware can provide an additional layer of protection by checking incoming requests before they reach application routes.

In this project, middleware is included primarily for testing and educational purposes, exploring route protection in Next.js. The main server-side session check is handled separately through `AuthWrapper`.

---

### 🎨 Tailwind CSS Customization

- Custom colours, fonts, backgrounds and gradients for branding and book displays.
- Responsive styling for different screen sizes.

---

### 📸 Screenshots

#### Desktop Views

![Home Page](public/screenshot-images/home/home-three.jpg)
---
![Home Page](public/screenshot-images/home/home-two.jpg)
---
![Popular Book Details Page](public/screenshot-images/home-popular-books-detail/popular-book-details-one.jpg)
---
![Popular Book Details Page](public/screenshot-images/home-popular-books-detail/popular-book-slid-image.jpg)
---
![Popular Book Details Page](public/screenshot-images/home-popular-books-detail/popular-book-details-two.jpg)
---
![Store Page](public/screenshot-images/store/store-main-page-one.jpg)
---
![Store Book Details Page](public/screenshot-images/store-details-item/store-detaile-nine.jpg)
---
![Store Book Details Page](public/screenshot-images/store-details-item/store-detaile-ten.jpg)
---
![Dashboard Page](public/screenshot-images/dashboard/login-form-one.jpg)
---
![Order List Page](public/screenshot-images/order-list/order-list-add-item.jpg)
---
![Basket Page](public/screenshot-images/basket/basket-items-two.jpg)
---
![Basket Page](public/screenshot-images/basket/basket-empty.jpg)
---
![Search Results Page](public/screenshot-images/search/search-items-one.jpg)
---
![Footer](public/screenshot-images/footer/footer.jpg)
---
#### Responsive Views

![Tablet View](public/screenshot-images/tablet-responsive/home-one.jpg)
---
![Tablet View](public/screenshot-images/tablet-responsive/home-two.jpg)
---
![Tablet View](public/screenshot-images/tablet-responsive/home-popular-book-one.jpg)
---
![Tablet View](public/screenshot-images/tablet-responsive/home-popular-book-two.jpg)
---
![Tablet View](public/screenshot-images/tablet-responsive/home-popular-book-four.jpg)
---
![Tablet View](public/screenshot-images/tablet-responsive/store-one.jpg)
---
![Tablet View](public/screenshot-images/tablet-responsive/item-details-page-three.jpg)
---
![Mobile View](public/screenshot-images/mobile-responsive/home-one.jpg)
---
![Mobile View](public/screenshot-images/mobile-responsive/store-product-details-one.jpg)
---
![Mobile View](public/screenshot-images/mobile-responsive/basket-one.jpg)
---
![Mobile View](public/screenshot-images/mobile-responsive/order-list-one.jpg)
---
![Mobile View](public/screenshot-images/mobile-responsive/search-result-not-found.jpg)

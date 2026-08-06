<div align="center">

  <img src="https://img.shields.io/badge/MediQuick-Online%20Medicine%20Delivery-10703F?style=for-the-badge&logo=react&logoColor=white" alt="MediQuick Banner" />

  <h1>💊 MediQuick</h1>

  <p><strong>Your trusted online pharmacy — fast, genuine & delivered in 1 hour.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-19.x-61DAFB?style=flat-square&logo=react&logoColor=black" />
    <img src="https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white" />
    <img src="https://img.shields.io/badge/TailwindCSS-4.x-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
    <img src="https://img.shields.io/badge/Framer%20Motion-12.x-EF0074?style=flat-square&logo=framer&logoColor=white" />
    <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" />
  </p>

  <p>
    <a href="https://github.com/deepak-nishad-72/MediQuick">
      <img src="https://img.shields.io/github/stars/deepak-nishad-72/MediQuick?style=social" />
    </a>
    <a href="https://github.com/deepak-nishad-72/MediQuick/issues">
      <img src="https://img.shields.io/github/issues/deepak-nishad-72/MediQuick?style=flat-square&color=red" />
    </a>
    <a href="https://github.com/deepak-nishad-72/MediQuick/commits/main">
      <img src="https://img.shields.io/github/last-commit/deepak-nishad-72/MediQuick?style=flat-square" />
    </a>
  </p>

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Pages & Routes](#-pages--routes)
- [Getting Started](#-getting-started)
- [Screenshots](#-screenshots)
- [Contact](#-contact)

---

## 🏥 About

**MediQuick** is a modern, full-featured online medicine delivery web application built with **React 19** and **Vite**. It enables users to browse medicines by category, add them to a live cart, track their orders, and contact the pharmacy — all from one beautifully designed interface.

> Serving Gorakhpur & nearby areas with **1-hour express delivery within 5 KM**.

---

## 🚀 Live Demo

> 🔗 Coming soon — deployment in progress.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🛒 **Live Cart** | Add medicines from any page — cart updates instantly across the app via React Context |
| 🔢 **Cart Badge** | Navbar shows real-time item count badge on the cart icon |
| 🔍 **Product Search** | Search & filter medicines by name, category, and subcategory |
| 📦 **Order Tracking** | Full order tracking page with step-by-step progress UI |
| 📬 **Contact Page** | Animated contact form with real Google Maps integration |
| 🌍 **Google Maps** | Embedded interactive Google Map showing the pharmacy's exact location |
| 🎨 **Animations** | Smooth Framer Motion animations on inputs, page entries, and interactive elements |
| 📱 **Fully Responsive** | Mobile-first layout — works seamlessly on all screen sizes |
| 🔔 **Toast Notifications** | Real-time feedback on cart actions, form submissions, and errors |
| 🏷️ **Promo Codes** | Discount promo code support on the cart page |
| 📄 **Multiple Pages** | Home, About, Products, Categories, Contact, Track Order, Cart, Login |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | Core UI library |
| **Vite 8** | Lightning-fast build tool & dev server |
| **Tailwind CSS 4** | Utility-first styling |
| **Framer Motion 12** | Animations & transitions |
| **React Router DOM 7** | Client-side routing |
| **React Hot Toast** | Toast notification system |
| **React Icons** | Icon library (FA, MD, IO, HI2, LU, CI, BI) |
| **React Context API** | Global cart state management |

---

## 📁 Project Structure

```
MediQuick/
├── public/
├── src/
│   ├── assets/                  # Images & media assets
│   │   ├── contact_hero.png
│   │   ├── cart_banner.png
│   │   ├── track_banner.png
│   │   ├── world_map.png
│   │   ├── item1.png
│   │   └── item2.png
│   │
│   ├── components/
│   │   ├── Navbar.jsx           # Fixed top navbar with cart badge
│   │   └── Footer.jsx           # Site footer
│   │
│   ├── context/
│   │   └── CartContext.jsx      # Global cart state (add, remove, qty, clear)
│   │
│   ├── data/
│   │   └── medicines.js         # Medicine data catalogue
│   │
│   ├── pages/
│   │   ├── Home.jsx             # Landing page with hero, categories & bestsellers
│   │   ├── About.jsx            # About MediQuick page
│   │   ├── Products.jsx         # Products listing with search & filter
│   │   ├── MedicineCard.jsx     # Reusable medicine card with Add to Cart
│   │   ├── Sidebar.jsx          # Category filter sidebar for Products
│   │   ├── Categories.jsx       # Browse by category page
│   │   ├── Contact.jsx          # Contact form + Google Maps
│   │   ├── TrackOrder.jsx       # Order tracking with progress steps
│   │   ├── Cart.jsx             # Shopping cart with order summary & checkout
│   │   ├── Login.jsx            # Login page
│   │   └── Forgot_Password.jsx  # Password recovery page
│   │
│   ├── App.jsx                  # Route definitions
│   ├── main.jsx                 # Entry point — CartProvider + Toaster
│   └── index.css                # Global styles
│
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🗺️ Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | **Home** | Hero banner, categories, best sellers, delivery CTA |
| `/about` | **About** | Team & mission info |
| `/products` | **Products** | Search, filter & browse medicines |
| `/categories` | **Categories** | Browse by category |
| `/contact` | **Contact** | Animated form + live Google Maps |
| `/track-order` | **Track Order** | Order progress tracker |
| `/cart` | **Cart** | Live cart, qty control, promo code, checkout |
| `/login` | **Login** | Authentication page |
| `/forgot-password` | **Forgot Password** | Password recovery |

---

## 🏁 Getting Started

### Prerequisites

- **Node.js** v18 or later
- **npm** v9 or later

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/deepak-nishad-72/MediQuick.git

# 2. Navigate into the project directory
cd MediQuick

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173** 🚀

### Build for Production

```bash
npm run build
```

Built files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 🧪 Promo Code

Try the promo code on the Cart page:

```
MEDISAVE20
```

This applies a **₹200 discount** on your order total.

---

## 📷 Screenshots

> Screenshots will be added after deployment.

---

## 🙋 Contact

| Info | Details |
|---|---|
| **Developer** | Deepak Nishad |
| **Email** | deepakn7267@gmail.com |
| **Phone** | +91 8423193193 |
| **Address** | Bishnpur khurnd dhanha tola, Sardar Nagar, Gorakhpur, UP |
| **GitHub** | [@deepak-nishad-72](https://github.com/deepak-nishad-72) |

---

## 📄 License

This project is licensed under the **MIT License** — you are free to use, modify, and distribute it.

---

<div align="center">

Made with ❤️ by **Deepak Nishad** — MediQuick Team

⭐ **Star this repo if you found it helpful!**

</div>

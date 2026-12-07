<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/b4a0782a-200f-4fab-95cc-f3863aa763ab" /># 🍕 Fast React Shop

A modern pizza ordering application built with **React 19**, **React Router 7**, **Redux Toolkit**, **Vite**, and **Tailwind CSS**. Users can browse pizzas, manage their cart, place orders, and track existing orders using unique order IDs.

* site is live at🚀 https://harshpanchaldev.github.io/Fast-React-App/
---

## ✨ Features

* 🍕 Dynamic pizza menu fetched from an API
* 🛒 Add multiple pizzas to the cart
* 📦 Place orders with name, phone number, and address
* 📍 Optional GPS location for easier delivery
* ⚡ Priority orders (+20% extra)
* 🔎 Track orders using a unique order ID
* 💵 Cash on delivery (no payment processing required)
* 🔄 Upgrade orders to priority even after placing them
* 🚫 No authentication required

---

## 📄 Pages

| Route             | Description          |
| ----------------- | -------------------- |
| `/`               | Home Page            |
| `/menu`           | Pizza Menu           |
| `/cart`           | Shopping Cart        |
| `/order/new`      | Create New Order     |
| `/order/:orderID` | Track Existing Order |

---

## 🛠 Tech Stack

### Frontend

* React 19
* React Router DOM 7
* Redux Toolkit
* React Redux
* Tailwind CSS
* Vite

### Development Tools

* ESLint
* Prettier
* PostCSS
* Autoprefixer
* gh-pages

---

## 📦 Dependencies

```json
{
  "@reduxjs/toolkit": "^2.12.0",
  "react": "^19.2.7",
  "react-dom": "^19.2.7",
  "react-redux": "^9.3.0",
  "react-router-dom": "^7.18.0"
}
```

---

## 📁 Project Structure

```text
src
│
├── features
│   ├── user
│   ├── menu
│   ├── cart
│   └── order
│
├── services
├── store
├── ui
├── App.jsx
└── main.jsx
```

---

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/DeveloperHarshPanchal/Fast-React-App.git
```

### Navigate to the Project Directory

```bash
cd Fast-React-App
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

---

## 🏗️ Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🌐 Deployment

This project is deployed using **GitHub Pages**.

Deploy manually:

```bash
npm run deploy
```

### Live Demo

🔗 **https://developerharshpanchal.github.io/Fast-React-App/**

---

## 📚 Concepts Practiced

* React Components
* Feature-Based Architecture
* Redux Toolkit State Management
* React Router 7
* Loaders and Actions
* API Integration
* Global State Management
* Responsive Design
* Tailwind CSS
* Vite Build System

---

## 🔮 Future Enhancements

* User Authentication
* Order History
* Favorite Pizzas
* Dark Mode
* Online Payment Integration
* Real-Time Order Status

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

Feel free to fork this repository and submit a pull request.

---

## 📜 License

This project is licensed under the MIT License.

---

## ⭐ Show Your Support

If you found this project helpful, please consider giving it a ⭐ on GitHub!

---

<p align="center">
  Made with ❤️ using React and Redux Toolkit
</p>

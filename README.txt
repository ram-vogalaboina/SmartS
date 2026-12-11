# 🅿️ Smart Spot Parking

A full-stack parking management system built with Node.js, Express.js, MongoDB, and JWT authentication. The platform enables secure vehicle management, real-time parking slot booking, digital wallet transactions, and booking history tracking through an intuitive web interface.

## 🚀 Live Demo

Coming Soon

## 📌 Overview

Smart Spot Parking is designed to simplify parking operations by providing a centralized platform for vehicle registration, slot booking, wallet payments, and booking management.

The system allows users to securely manage vehicles, view available slots, make bookings, track transaction history, and monitor parking activity from a single dashboard.

---

## ✨ Features

### 🔐 Authentication & Security
- User Registration & Login
- JWT Authentication
- Password Hashing with bcrypt
- Protected API Routes

### 🚗 Vehicle Management
- Add Vehicles
- View Registered Vehicles
- Delete Vehicles
- Default Vehicle Selection

### 🅿️ Smart Parking
- Real-Time Slot Availability
- Instant Slot Booking
- Booking Cancellation
- Booking Status Tracking

### 💳 Digital Wallet
- Wallet Top-Up
- Automatic Payment Deduction
- Wallet Balance Tracking
- Transaction History

### 📊 Dashboard
- User Profile Information
- Active Bookings
- Wallet Details
- Parking Statistics

### 📱 Responsive Interface
- Mobile Friendly Design
- Clean User Experience
- Easy Navigation

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT
- bcrypt

### Tools
- Git
- GitHub
- Postman
- VS Code

---

## 🏗️ System Architecture

```text
Client
   │
   ▼
Frontend (HTML, CSS, JavaScript)
   │
   ▼
Node.js + Express.js API
   │
   ├── Authentication
   ├── Vehicle Management
   ├── Booking Management
   ├── Wallet Management
   └── Transaction Management
   │
   ▼
MongoDB Database
```

---

## 📂 Project Structure

```text
SmartSpot/
│
├── server.js
├── package.json
├── models/
├── routes/
├── middleware/
├── public/
├── controllers/
└── database/
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/ram-vogalaboina/SmartS.git
cd SmartS
```

### Install Dependencies

```bash
npm install
```

### Start MongoDB

```bash
mongod
```

### Run Application

```bash
node server.js
```

### Open Browser

```text
http://localhost:3000
```

---

## 🔑 Demo Account

```text
Email: demo@smartspot.com
Password: demo123
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|----------|----------|----------|
| POST | /api/signup | Register User |
| POST | /api/login | User Login |
| GET | /api/me | User Profile |
| GET | /api/dashboard | Dashboard Data |
| GET | /api/slots | Available Slots |
| POST | /api/bookings | Create Booking |
| DELETE | /api/bookings/:id | Cancel Booking |
| GET | /api/vehicles | User Vehicles |
| POST | /api/vehicles | Add Vehicle |
| GET | /api/wallet | Wallet Balance |
| POST | /api/wallet/topup | Add Funds |
| GET | /api/transactions | Transaction History |

---

## 🔒 Security Features

- JWT-Based Authentication
- Password Hashing with bcrypt
- Protected Backend Routes
- Secure User Sessions
- MongoDB Data Protection

---

## 📸 Screenshots

### Login Page
![Login](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Booking System
![Booking](screenshots/booking.png)

---

## 🎯 Key Highlights

- Full-Stack Web Application
- RESTful API Architecture
- MongoDB Integration
- Secure Authentication System
- Digital Wallet Functionality
- Vehicle & Slot Management
- Scalable Backend Design

---

## 🚀 Future Improvements

- QR Code Entry & Exit
- Real-Time Notifications
- Online Payment Gateway
- Admin Dashboard
- Mobile Application
- GPS-Based Parking Navigation

---

## 👨‍💻 Author

**Ram Vogalaboina**

- GitHub: https://github.com/ram-vogalaboina
- LinkedIn: https://linkedin.com/in/ram-vogalaboina-b51a45387

⭐ If you found this project interesting, consider giving it a star.

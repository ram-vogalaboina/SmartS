# 🅿️ Smart Spot Parking

**A Full-Stack Smart Parking Management System**

Smart Spot Parking is a web-based parking management application built using **Node.js, Express.js, and MongoDB**. It provides a centralized platform for managing vehicles, booking parking slots, handling digital wallet transactions, and tracking parking activity through an intuitive dashboard.

The application features secure JWT-based authentication, parking slot availability, and automated wallet payment processing.

## ✨ Key Features

- **User Authentication** – Secure registration and login using JWT and bcrypt.
- **Vehicle Management** – Add, view, and delete registered vehicles.
- **Parking Management** – View available slots, book parking spaces, and cancel bookings.
- **Digital Wallet** – Add funds and manage parking payments.
- **Transaction History** – Track wallet top-ups and parking payments.
- **User Dashboard** – Monitor profile information, active bookings, and wallet balance.
- **Responsive Design** – User-friendly interface for desktop and mobile devices.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Tools | Git, GitHub, Postman, VS Code |

## 🏗️ System Architecture

```text
Client
  |
  v
Frontend (HTML, CSS, JavaScript)
  |
  v
Node.js + Express.js API
  |
  +-- Authentication
  +-- Vehicle Management
  +-- Booking Management
  +-- Wallet Management
  +-- Transaction Management
  |
  v
MongoDB Database
```

## 📂 Project Structure

```text
SmartS/
│
├── server.js
├── package.json
│
├── models/
├── routes/
├── controllers/
├── middleware/
├── public/
└── database/
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/ram-vogalaboina/SmartS.git
cd SmartS
```

**2. Install dependencies**

```bash
npm install
```

**3. Start MongoDB**

Ensure MongoDB is running locally.

**4. Run the application**

```bash
node server.js
```

**5. Open in browser**

```text
http://localhost:3000
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/signup` | Register user |
| POST | `/api/login` | User login |
| GET | `/api/me` | Get user profile |
| GET | `/api/dashboard` | Dashboard data |
| GET | `/api/slots` | View parking slots |
| POST | `/api/bookings` | Create booking |
| DELETE | `/api/bookings/:id` | Cancel booking |
| GET | `/api/vehicles` | Get vehicles |
| POST | `/api/vehicles` | Add vehicle |
| GET | `/api/wallet` | Get wallet balance |
| POST | `/api/wallet/topup` | Add wallet funds |
| GET | `/api/transactions` | Transaction history |

## 🔒 Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected API routes.
- Token-based user authorization.
- Backend validation for protected operations.

## 📸 Screenshots

Add actual application screenshots in the `screenshots/` folder.

**Login Page**

![Login Page](screenshots/login.png)

**Dashboard**

![Dashboard](screenshots/dashboard.png)

**Parking Booking**

![Booking System](screenshots/booking.png)

## 🚀 Future Enhancements

- QR code-based parking entry and exit.
- Real-time notifications.
- Online payment gateway integration.
- Admin dashboard.
- GPS-based parking navigation.
- Mobile application.

## 👨‍💻 Author

**Ram Vogalaboina**

B.Tech – Computer Science and Engineering (AI & ML)  
SR University

- GitHub: [ram-vogalaboina](https://github.com/ram-vogalaboina)
- LinkedIn: [Ram Vogalaboina](https://linkedin.com/in/ram-vogalaboina-b51a45387)

---

⭐ If you find this project interesting, consider giving it a star!


vogalaboinaramcharan_db_user
U4eorZ9g2BSCekj2

mongodb+srv://<db_username>:<db_password>@cluster0.whdpsjr.mongodb.net/
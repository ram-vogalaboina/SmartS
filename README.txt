# 🅿️ Smart Spot Parking

**A Full-Stack Smart Parking Management System**

Smart Spot Parking is a web-based parking management application developed using **Node.js, Express.js, and MongoDB**. It provides a centralized platform for managing vehicles, booking parking slots, handling digital wallet transactions, and tracking parking activity through a user-friendly dashboard.

The application features secure JWT-based authentication, real-time parking slot availability, and automated wallet payment processing.

## ✨ Key Features

- **User Authentication:** Secure registration and login using JWT authentication and bcrypt password hashing.
- **Vehicle Management:** Add, view, and delete registered vehicles, with default vehicle selection.
- **Parking Management:** View parking slot availability, book slots, cancel bookings, and track booking status.
- **Digital Wallet:** Add wallet funds, process booking payments, and monitor wallet balances.
- **Transaction History:** Maintain a record of wallet top-ups and parking payments.
- **User Dashboard:** View profile information, active bookings, wallet balance, and parking statistics.
- **Responsive Interface:** Clean and user-friendly interface designed for desktop and mobile devices.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Development | RESTful APIs |
| Development Tools | Git, GitHub, Postman, VS Code |

## 🏗️ System Architecture

```text
             Client
                |
                ▼
       Frontend Application
        HTML, CSS, JavaScript
                |
                ▼
        Express.js REST API
                |
        ┌───────┼────────┐
        ▼       ▼        ▼
   Authentication Booking  Wallet
        |       |        |
        └───────┼────────┘
                ▼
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

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/ram-vogalaboina/SmartS.git
cd SmartS
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure MongoDB

Make sure MongoDB is installed and running locally.

Default database connection:

```text
mongodb://127.0.0.1:27017/smartspot
```

### 4. Start the Application

```bash
node server.js
```

### 5. Open in Browser

```text
http://localhost:3000
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/signup` | Register a new user |
| POST | `/api/login` | Authenticate user |
| GET | `/api/me` | Retrieve user profile |
| GET | `/api/dashboard` | Get dashboard data |
| GET | `/api/slots` | View parking slots |
| POST | `/api/bookings` | Create a booking |
| DELETE | `/api/bookings/:id` | Cancel a booking |
| GET | `/api/vehicles` | Retrieve vehicles |
| POST | `/api/vehicles` | Add a vehicle |
| GET | `/api/wallet` | View wallet balance |
| POST | `/api/wallet/topup` | Add wallet funds |
| GET | `/api/transactions` | View transaction history |

## 🔐 Security

- JWT-based user authentication.
- Password hashing using bcryptjs.
- Authentication middleware for protected API routes.
- Token-based access to user-specific resources.
- Backend validation for protected operations.

## 📸 Application Screenshots

Add screenshots of the actual application to showcase its interface and functionality.

| Login Page | Dashboard |
|---|---|
| `screenshots/login.png` | `screenshots/dashboard.png` |

| Parking Booking |
|---|
| `screenshots/booking.png` |

## 🚀 Future Enhancements

- QR code-based parking entry and exit.
- Real-time booking notifications.
- Online payment gateway integration.
- Admin dashboard and parking analytics.
- GPS-based parking navigation.
- Mobile application support.

## 👨‍💻 Author

**Ram Vogalaboina**

B.Tech Computer Science and Engineering (AI & ML)  
SR University

- **GitHub:** https://github.com/ram-vogalaboina
- **LinkedIn:** https://linkedin.com/in/ram-vogalaboina-b51a45387

---

⭐ If you find this project useful, consider giving it a star!
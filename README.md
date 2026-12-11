# 🅿️ Smart Spot Parking

**A Full-Stack Smart Parking Management System**

Smart Spot Parking is a web-based parking management application built using **Node.js, Express.js, and MongoDB**. It provides a centralized platform for managing vehicles, booking parking slots, handling digital wallet transactions, and tracking parking activity through an intuitive dashboard.

The application features JWT-based authentication, parking slot management, automated wallet payments, and booking history tracking.

## 🚀 Live Demo

**Live Application:** [https://smarts-9zh3.onrender.com](https://smarts-9zh3.onrender.com)

## ✨ Key Features

- **User Authentication:** Secure registration and login using JWT authentication and bcrypt password hashing.
- **Vehicle Management:** Add, view, and delete registered vehicles.
- **Parking Management:** View available parking slots, book parking spaces, cancel bookings, and track booking status.
- **Digital Wallet:** Add funds, process parking payments, and manage wallet balances.
- **Transaction History:** Track wallet top-ups and parking payment records.
- **User Dashboard:** Monitor profile information, active bookings, wallet balance, and parking statistics.
- **Responsive Interface:** User-friendly interface designed for desktop and mobile devices.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Development | RESTful APIs |
| Development Tools | Git, GitHub, Postman, VS Code |
| Deployment | Render, MongoDB Atlas |

## 🏗️ System Architecture

```text
             Client
                |
                v
       Frontend Application
        HTML, CSS, JavaScript
                |
                v
        Express.js REST API
                |
        +-------+--------+
        |       |        |
        v       v        v
   Authentication Booking Wallet
        |       |        |
        +-------+--------+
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

### 1. Clone the Repository

```bash
git clone https://github.com/ram-vogalaboina/SmartS.git
cd SmartS
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Make sure your `.env` file is included in `.gitignore`.

### 4. Start MongoDB

Ensure MongoDB is running locally or configure your MongoDB Atlas connection.

### 5. Run the Application

```bash
node server.js
```

### 6. Open in Browser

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
| GET | `/api/vehicles` | Retrieve registered vehicles |
| POST | `/api/vehicles` | Add a vehicle |
| GET | `/api/wallet` | View wallet balance |
| POST | `/api/wallet/topup` | Add wallet funds |
| GET | `/api/transactions` | View transaction history |

## Security

- JWT-based user authentication.
- Password hashing using bcryptjs.
- Protected backend API routes.
- Token-based user authorization.
- Environment-based configuration for sensitive credentials.

## 📸 Application Screenshots

Add screenshots of the deployed application to the `screenshots/` folder.

### Login Page

![Login Page](screenshots/login.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Parking Booking

![Parking Booking](screenshots/booking.png)

## Future Enhancements

- QR code-based parking entry and exit.
- Real-time booking notifications.
- Online payment gateway integration.
- Admin dashboard and parking analytics.
- GPS-based parking navigation.
- Mobile application support.

## 👨 Author

**Ram Vogalaboina**

B.Tech – Computer Science and Engineering (AI & ML)  
SR University

- **GitHub:** [ram-vogalaboina](https://github.com/ram-vogalaboina)
- **LinkedIn:** [Ram Vogalaboina](https://linkedin.com/in/ram-vogalaboina-b51a45387)

---

⭐ If you find this project interesting, consider giving it a star!
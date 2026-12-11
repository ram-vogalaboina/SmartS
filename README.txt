===========================================================
  SMART SPOT PARKING — MongoDB + Node.js Backend
===========================================================

REQUIREMENTS
------------
- Node.js  (https://nodejs.org)
- MongoDB  (local) or MongoDB Atlas (cloud)

SETUP
-----
1. Install dependencies:
     npm install

2. Start MongoDB locally:
     mongod
   OR set your Atlas URI as an environment variable:
     $env:MONGO_URI = "mongodb+srv://<user>:<pass>@cluster.mongodb.net/smartspot"

3. Start the server:
     node server.js

4. Open in browser:
     http://localhost:3000

DEMO LOGIN
----------
  Email:    demo@smartspot.com
  Password: demo123

API ROUTES
----------
  POST   /api/signup            - Register new user
  POST   /api/login             - Login, returns JWT token
  GET    /api/me                - Current user profile
  GET    /api/dashboard         - Dashboard stats
  GET    /api/slots?level=B1    - Get slots for a level (B1/B2/B3)
  GET    /api/bookings          - User's active bookings
  POST   /api/bookings          - Create booking (deducts wallet)
  DELETE /api/bookings/:id      - Cancel booking
  GET    /api/vehicles          - User's vehicles
  POST   /api/vehicles          - Add vehicle
  DELETE /api/vehicles/:id      - Remove vehicle
  GET    /api/wallet            - Wallet balance
  POST   /api/wallet/topup      - Add money to wallet
  GET    /api/transactions      - Transaction history
  GET    /api/history           - All bookings (all statuses)

MONGODB COLLECTIONS
-------------------
  users          - name, email, phone, password (hashed), walletBalance
  vehicles       - userId, number, type, color, isDefault
  slots          - slotId, level (B1/B2/B3), status, type (90 slots seeded)
  bookings       - userId, slotId, level, vehicle, price, duration, status
  transactions   - userId, type (payment/topup), amount, description

NOTES
-----
- Passwords are hashed with bcrypt (never stored in plaintext)
- Auth uses JWT tokens (stored in localStorage as ss_token)
- Slots are seeded automatically on first run (90 slots × 3 levels)
- For production: change JWT_SECRET in server.js, use Atlas URI, add HTTPS
===========================================================

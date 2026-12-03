# Farmer Friend (MERN Stack)

A full-stack digital agriculture platform built with **MongoDB Atlas, Express.js, React (Vite), and Node.js**.

## Features
- **Farmer & Buyer Authentication**: JWT-based login, registration, and profile management.
- **Role-Based Dashboard**: Manage marketplace listings, track incoming/outgoing orders, and update order status.
- **Farmer Marketplace**: Buy and sell crops, seeds, fertilizers, and pesticides directly.
- **Crop & Disease Advisory**: Season-wise guides (Kharif/Rabi/Zaid) with soil, irrigation, fertilizer schedules, and disease remedies.
- **Mandi Prices & Weather**: State-wise crop modal prices and weather advisories.
- **Equipment Rental**: List and book tractors, rotavators, harvesters, and sprayers.
- **Govt Schemes & Community Forum**: Details on PM-KISAN, PMFBY, KCC, Soil Health Card, plus a Q&A forum.

## Setup & Run
### 1. Seed MongoDB Atlas (optional, adds sample data)
```bash
cd backend
npm run seed
```

### 2. Start Backend Server
```bash
cd backend
npm run dev
```
Runs on `http://localhost:5000`.

### 3. Start Frontend Dev Server
```bash
cd frontend
npm run dev
```
Runs on `http://localhost:5173`.


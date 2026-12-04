# SokoLink — Agricultural Market Access Platform

SokoLink is a web-based agricultural market access platform that connects smallholder farmers and buyers, supports produce trading, and provides market price intelligence.

The platform enables farmers to list agricultural produce, buyers to place orders, and administrators to manage markets and record produce prices.

## Sustainable Development Goals (SDGs)

- **SDG 2 — Zero Hunger:** Supports access to agricultural produce and markets.
- **SDG 8 — Decent Work and Economic Growth:** Helps farmers access buyers and market opportunities.
- **SDG 12 — Responsible Consumption and Production:** Improves access to agricultural market information.

## Live Application and Repository

- **Frontend (Vercel):** https://sokolink-brown.vercel.app/
- **Backend API (Render):** Add deployed backend URL when available.
- **Source Code:** https://github.com/Kiluhub/sokolink

## Features

### Farmer Dashboard
- Register and log in as a farmer.
- Create and manage produce listings.
- View incoming orders for listed produce.
- Accept or reject pending orders.
- Process accepted orders and mark them as completed.

### Buyer Dashboard
- Register and log in as a buyer.
- Browse and search available produce.
- Add produce to a shopping cart.
- Place orders with a delivery location.
- View order information and order status.

### Administrator Dashboard
- Access a role-protected administration dashboard.
- Create and manage agricultural markets.
- Record produce prices across different markets.
- View recorded market price information.

### Advanced Feature: Market Price Intelligence

- Compare recorded prices for selected produce.
- Identify the lowest, highest and average recorded prices.
- View market-by-market price comparisons.
- Review historical price records by date and market.

Market price intelligence is based on recorded data and does not represent guaranteed live market quotations.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- NestJS
- TypeScript
- Node.js
- Prisma ORM
- JWT authentication
- bcrypt password hashing
- class-validator

### Database
- PostgreSQL
- Neon Database

### Deployment
- Vercel — Frontend hosting
- Render — Backend hosting (when deployed)
- Neon — PostgreSQL database hosting

## Project Structure

```text
sokolink/
├── api/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── auth/
│   │   ├── categories/
│   │   ├── markets/
│   │   ├── market-prices/
│   │   ├── orders/
│   │   ├── produce/
│   │   └── prisma/
│   └── test/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── AdminDashboard.jsx
│   │   ├── BuyerDashboard.jsx
│   │   ├── FarmerDashboard.jsx
│   │   ├── MarketIntelligence.jsx
│   │   └── App.jsx
├── screenshots/
├── README.md
├── DEPLOYMENT.md
└── CONTRIBUTIONS.md
```

## Local Setup and Installation

### Requirements

- Node.js
- npm
- PostgreSQL database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Kiluhub/sokolink.git
cd sokolink
```

### 2. Configure the Backend

```bash
cd api
npm install
```

Create an `api/.env` file:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secure_jwt_secret"
```

Generate Prisma Client and apply database migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

Start the backend:

```bash
npm run start:dev
```

The backend uses port `3000` by default.

### 3. Configure the Frontend

Open another terminal:

```bash
cd ~/Desktop/sokolink/client
npm install
```

Create a `client/.env` file:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 4. Production Builds

Backend:

```bash
cd ~/Desktop/sokolink/api
npx nest build
```

Frontend:

```bash
cd ~/Desktop/sokolink/client
npm run build
```

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/produce` | Retrieve produce listings |
| GET | `/markets` | Retrieve available markets |
| POST | `/markets` | Create a market |
| GET | `/market-prices` | Retrieve recorded price information |
| POST | `/market-prices` | Record a market price |
| GET | `/market-prices/compare/:produceId` | Compare produce prices |
| GET | `/market-prices/history/:produceId` | Retrieve historical price records |
| POST | `/orders` | Place a produce order |

Protected endpoints require appropriate authentication and authorization. Administrator operations require the appropriate administrator role.

## Screenshots

The `screenshots/` directory contains screenshots of the application's actual user interface.

The following screenshots are recommended:

1. `login.png` — Application login page.
2. `farmer-dashboard.png` — Farmer dashboard.
3. `buyer-dashboard.png` — Buyer dashboard.
4. `admin-dashboard.png` — Administrator dashboard.
5. `market-intelligence.png` — Market price intelligence interface.

### Application Preview

#### Farmer Dashboard

![Farmer Dashboard](screenshots/farmer-dashboard.png)

#### Buyer Dashboard

![Buyer Dashboard](screenshots/buyer-dashboard.png)

#### Administrator Dashboard

![Administrator Dashboard](screenshots/admin-dashboard.png)

#### Market Price Intelligence

![Market Price Intelligence](screenshots/market-intelligence.png)

## Testing and Quality Checks

### Backend Build

```bash
cd api
npx nest build
```

### Frontend Build

```bash
cd client
npm run build
```

### Backend Unit Tests

```bash
cd api
npm test
```

Successful production builds confirm that the frontend and backend compile without build errors.

## Security

- Passwords are stored as hashed values using bcrypt.
- Authentication uses JWT access tokens.
- Role-based guards protect restricted operations.
- Environment variables hold sensitive configuration.
- Database credentials and authentication secrets must never be committed to version control.

## Project Purpose

SokoLink aims to improve agricultural market access by connecting smallholder farmers directly with buyers.

By combining produce listings, order management and market price intelligence, the platform supports more organized agricultural trading and improves access to useful market information.

## License

Add the license applicable to this project before distributing it.

# SokoLink — Agricultural Market Access Platform

SokoLink is an agricultural marketplace designed to connect smallholder farmers
directly with buyers. Farmers can list available produce and manage incoming
orders, while buyers can discover produce, place orders and track purchases.
The platform also provides market price records to support more informed
buying and selling decisions.

## LINKS


https://sokolink-brown.vercel.app/
https://github.com/Kiluhub/sokolink
## Features

### Farmer
- Register and log in as a farmer.
- Create and manage produce listings.
- View incoming orders for listed produce.
- Accept or reject pending orders.
- Process accepted orders and mark them completed.

### Buyer
- Register and log in as a buyer.
- Browse available produce and search listings.
- Add produce to a shopping cart.
- Place orders with a delivery location.
- View order history and order status.

### Administrator
- Access a role-protected administration dashboard.
- Create and manage markets.
- Record produce prices for different markets.
- View recorded market price information.

### Market Price Intelligence
- View recorded prices for selected produce.
- Compare recorded prices across markets.
- Identify the lowest, highest and average recorded prices.
- Review historical price records by date and market.

Market intelligence is based on records entered into the platform. It does
not represent guaranteed live market quotations.

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend**
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT authentication
- bcrypt password hashing
- class-validator

**Database**
- PostgreSQL hosted with Neon

## Project Structure

```text
sokolink/
├── api/
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── auth/
│       ├── markets/
│       ├── market-prices/
│       ├── orders/
│       ├── produce/
│       └── ...
├── client/
│   └── src/
│       ├── AdminDashboard.jsx
│       ├── BuyerDashboard.jsx
│       ├── FarmerDashboard.jsx
│       ├── MarketIntelligence.jsx
│       └── App.jsx
└── README.md
```

## Requirements

- Node.js
- npm
- PostgreSQL database

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/Kiluhub/sokolink.git
cd sokolink
```

### 2. Configure the backend

```bash
cd api
npm install
```

Create an `api/.env` file using the following template:

```env
DATABASE_URL="your-postgresql-connection-string"
JWT_SECRET="your-long-random-secret"
```

Use the database connection settings provided by your PostgreSQL host.
Do not commit `.env` files or share database credentials.

Generate the Prisma client and apply the existing migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

Start the backend:

```bash
npm run start:dev
```

The API uses port `3000` by default.

### 3. Configure the frontend

Open another terminal:

```bash
cd sokolink/client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

## Market Price API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/market-prices` | List recorded market prices |
| GET | `/market-prices/compare/:produceId` | Compare prices for selected produce |
| GET | `/market-prices/history/:produceId` | Retrieve historical price records |
| POST | `/market-prices` | Record a market price (ADMIN) |
| GET | `/markets` | List markets |
| GET | `/markets/:id` | View a market and its price records |
| POST | `/markets` | Create a market (ADMIN) |
| DELETE | `/markets/:id` | Delete a market (ADMIN) |

Protected endpoints require a valid JWT access token. Administrator endpoints
also require the ADMIN role.

## Security

- Passwords are stored as hashes.
- Authentication uses JWT access tokens.
- Role-based guards protect restricted operations.
- Environment files containing secrets must remain outside version control.

## Development Checks

Run the backend build from `api/`:

```bash
npx nest build
```

Run the frontend production build from `client/`:

```bash
npm run build
```

Run backend tests from `api/`:

```bash
npm test
```

## Project Purpose

SokoLink aims to improve access to agricultural markets by helping farmers
reach buyers, supporting more organized produce orders and making recorded
market price information easier to compare.

## License

Add the license applicable to this project before distributing it.

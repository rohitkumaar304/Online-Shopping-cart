# MegaMart - E-commerce Application

A full-stack e-commerce application with React frontend and Node.js/Express backend.

## Project Structure

```
Mega Mart/
├── backend/          # Node.js/Express API server
│   ├── routes/       # API routes (products, cart, auth)
│   ├── data/         # Product data
│   └── server.js     # Express server entry point
├── frontend/         # React application
│   ├── src/          # React source code
│   └── public/       # Static files
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Quick Start

**For detailed setup instructions, see [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)**

### Database
**Database Name: `megamart`**

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)

### Quick Setup

1. **Install MongoDB** (if using local):
   - Windows: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - macOS: `brew install mongodb-community`
   - Linux: `sudo apt-get install mongodb`

2. **Backend:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB connection string
   npm run seed  # Seed database with initial data
   npm start
   ```

3. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm start
   ```

The backend runs on `http://localhost:5000` and frontend on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional):
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Cart
- `GET /api/cart/:userId` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove/:productId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear cart

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

## Default Login Credentials

- Email: `admin@megamart.com`
- Password: `admin123`

Or

- Email: `user@megamart.com`
- Password: `user123`

## Features

- Product listing and browsing
- Shopping cart functionality
- User authentication
- Add/remove items from cart
- Update item quantities
- Responsive design

## Technologies Used

### Backend
- Node.js
- Express.js
- CORS

### Frontend
- React
- React Router
- Axios
- React Hot Toast
- Bootstrap

## Development

To run both frontend and backend simultaneously, you can use two terminal windows or a process manager like `concurrently`.

## Production Build

### Frontend
```bash
cd frontend
npm run build
```

### Backend
The backend is ready for production. Make sure to set `NODE_ENV=production` in your environment variables.

## License

ISC

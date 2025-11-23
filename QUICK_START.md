# Quick Start Guide

## Database Name
**`megamart`**

## How to Run

### 1. Install MongoDB
- **Windows**: Download from https://www.mongodb.com/try/download/community
- **macOS**: `brew install mongodb-community && brew services start mongodb-community`
- **Linux**: `sudo apt-get install mongodb && sudo systemctl start mongodb`

### 2. Start Backend

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm start
```

Backend runs on: **http://localhost:5000**

### 3. Start Frontend (New Terminal)

```bash
cd frontend
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/megamart
JWT_SECRET=your-secret-key
```

### Frontend (.env) - Optional
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Default Login
- Email: `admin@megamart.com`
- Password: `admin123`

## Database Collections
- `users` - User accounts
- `products` - Product catalog  
- `carts` - Shopping carts

For detailed instructions, see [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)


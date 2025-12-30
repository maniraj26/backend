# VayuMitra.sky Backend API

Backend API for the VayuMitra.sky Drone Delivery Service built with Node.js, Express, and MongoDB.

## Features

- User Authentication (Registration, Login)
- Admin Authentication
- Product Management
- Cart Management
- Order Management
- Razorpay Payment Integration
- JWT-based Authentication

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Razorpay Account (for payment integration)

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
   - MongoDB connection string
   - JWT secret key
   - Razorpay API keys

## Configuration

### MongoDB Setup

**Local MongoDB:**
- Install MongoDB locally
- Default connection: `mongodb://localhost:27017/vayumitra`

**MongoDB Atlas (Cloud):**
- Create a free cluster at https://www.mongodb.com/cloud/atlas
- Get your connection string
- Update `MONGODB_URI` in `.env`

### Razorpay Setup

1. Sign up at https://razorpay.com
2. Go to Settings > API Keys
3. Generate Test/Live keys
4. Update `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in `.env`

## Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/me` - Get current user (requires auth)

### Products
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/:itemId` - Update cart item quantity
- `DELETE /api/cart/remove/:itemId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `GET /api/orders` - Get all orders (Admin only)
- `PUT /api/orders/:id/status` - Update order status (Admin only)
- `PUT /api/orders/:id/cancel` - Cancel order

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify-payment` - Verify payment
- `GET /api/payments/status/:orderId` - Get payment status

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Example API Usage

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123"
}
```

### Create Order
```bash
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderType": "food",
  "description": "Food delivery order",
  "location": {
    "latitude": "28.6139",
    "longitude": "77.2090"
  },
  "totalAmount": 500
}
```

### Create Payment Order
```bash
POST /api/payments/create-order
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 500,
  "orderId": "order_id_here"
}
```

## Creating Admin User

To create an admin user, you can use MongoDB directly or create a script:

```javascript
const User = require('./models/User');
const user = new User({
  name: 'Admin',
  email: 'admin@vayumitra.com',
  phone: '1234567890',
  password: 'admin123',
  role: 'admin'
});
await user.save();
```

## File Uploads (Cloudinary)

This project now uses Cloudinary for file uploads (images/videos). Main points:

- Multer memory storage is used to handle incoming multipart requests in memory (no local filesystem storage).
- The Cloudinary client is configured in `config/cloudinary.js` using env vars.
- Upload helpers are in `services/cloudinaryService.js` (upload, delete, replace).
- Validation is done using Zod schemas in `validators/` and `middleware/validateRequest.js`.
- Upload routes are protected with JWT + role-based `isAdmin` middleware.

Required environment variables (see `.env.example`):

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Install the additional dependencies:

```bash
npm install cloudinary zod
```

### Upload Endpoints

- POST /api/upload/product-image (field name: `image`) - single file (Admin only)
- POST /api/upload/multiple (field name: `files`) - multiple files (Admin only, form-data array)
- POST /api/upload/replace (field name: `file`) - replace existing file; body may include `oldPublicId` (Admin only)
- DELETE /api/upload/:publicId - delete file by Cloudinary public id (Admin only)

All endpoints require Authorization header: `Bearer <token>`.

Example single upload using curl:

```bash
curl -X POST "http://localhost:5000/api/upload/product-image" \
  -H "Authorization: Bearer <token>" \
  -F "image=@/path/to/image.jpg" \
  -F "folder=products"
```

---

## License

ISC


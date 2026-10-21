# House Rent Application - Quick Start Guide

## 🏠 Project Overview

House Rent is a full-stack web application for property rental management with three user roles:

- **Renter**: Browse and book properties
- **Owner**: List and manage properties
- **Admin**: Manage users and bookings

---

## 📦 Tech Stack

- **Frontend**: React 19 + Vite + React Router
- **Backend**: Express.js + Node.js
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JWT + bcryptjs

---

## 🚀 Local Development Setup

### **Step 1: Install Dependencies**

```bash
# Install root dependencies (if any)
npm install

# Backend setup
cd server
npm install

# Frontend setup
cd ../client
npm install
```

### **Step 2: Configure Environment**

**Backend** (`server/.env`):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/house-rent
JWT_SECRET=mysecretkey123
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Frontend** (`client/.env.local`):

```env
VITE_API_URL=http://localhost:5000/api
```

### **Step 3: Start MongoDB**

```bash
# Using MongoDB Community Edition (Windows)
mongod

# OR using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### **Step 4: Start Development Servers**

**Terminal 1 - Backend**:

```bash
cd server
npm run dev
```

Expected: `Server is listening on port 5000`

**Terminal 2 - Frontend**:

```bash
cd client
npm run dev
```

Expected: `Local: http://localhost:5173/`

---

## 📝 Test User Accounts

### Create Test Users

1. Visit `http://localhost:5173/register`
2. Register with these roles:

| Email           | Password | Role   | Purpose                    |
| --------------- | -------- | ------ | -------------------------- |
| renter@test.com | test123  | Renter | Browse & book properties   |
| owner@test.com  | test123  | Owner  | Create & manage properties |
| admin@test.com  | test123  | Admin  | Manage all data            |

**Note**: First Admin user must be created manually in MongoDB:

```javascript
db.users.insertOne({
  name: "Admin User",
  email: "admin@test.com",
  password: <bcrypt-hashed>,
  type: "Admin",
  isGranted: true
})
```

---

## 🧪 Testing the Application

### **1. Renter Flow**

```
1. Register as Renter
2. Login → Home page
3. Browse properties (GET /api/users/properties)
4. Save properties (POST /api/users/save-property/:id)
5. Book property (POST /api/users/bookings)
6. View my bookings (GET /api/users/my-bookings)
7. Check stats (GET /api/users/stats)
```

### **2. Owner Flow**

```
1. Register as Owner
2. Login → Owner Dashboard
3. Add property with image (POST /api/owner/add-property)
4. View my properties (GET /api/owner/my-properties)
5. View booking requests (GET /api/owner/bookings)
6. Approve/Reject bookings (PUT /api/owner/update-status)
7. Check stats (GET /api/owner/stats)
```

### **3. Admin Flow**

```
1. Login as Admin
2. Admin Panel → View Users
3. View All Properties
4. View All Bookings
5. Grant/Revoke Owner Access (PUT /api/admin/users/:id/grant)
```

---

## 📚 API Endpoints Reference

### **Authentication** (`/api/users`)

- `POST /register` - Register new user
- `POST /login` - Login user

### **Properties** (`/api/users`)

- `GET /properties` - Get all properties
- `POST /bookings` - Book a property
- `PUT /save-property/:id` - Save/unsave property
- `GET /saved-ids` - Get saved property IDs
- `GET /my-bookings` - Get user's bookings
- `GET /stats` - Get renter statistics

### **Owner** (`/api/owner`)

- `POST /add-property` - Add new property (multipart)
- `GET /my-properties` - Get owner's properties
- `GET /bookings` - Get bookings for owner's properties
- `PUT /update-status` - Update booking status
- `DELETE /property/:id` - Delete property
- `PUT /property/:id` - Update property
- `GET /stats` - Get owner statistics

### **Admin** (`/api/admin`)

- `GET /users` - Get all users
- `GET /properties` - Get all properties
- `GET /bookings` - Get all bookings
- `PUT /users/:id/grant` - Toggle owner grant status

---

## 🐛 Common Issues & Fixes

### **MongoDB Connection Failed**

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Fix**: Start MongoDB service or use cloud Atlas

### **CORS Error**

```
Access to XMLHttpRequest blocked by CORS policy
```

**Fix**: Check CLIENT_URL in server/.env matches frontend URL

### **Image Upload Failed**

```
Error: ENOENT: no such file or directory
```

**Fix**: Create `server/uploads/` folder or use Cloudinary

### **JWT Token Expired**

```
Not authorized, token failed
```

**Fix**: Login again to get new token (expires after 30 days)

---

## 🔍 Database Structure

### Users Collection

```json
{
  "_id": ObjectId,
  "name": "John Doe",
  "email": "john@example.com",
  "password": "bcrypt-hashed",
  "type": "Renter|Owner|Admin",
  "savedProperties": [ObjectId],
  "isGranted": true,
  "createdAt": Date,
  "updatedAt": Date
}
```

### Properties Collection

```json
{
  "_id": ObjectId,
  "ownerId": ObjectId,
  "propertyType": "Apartment",
  "propertyAdType": "Rent|Sell",
  "propertyAddress": "123 Main St",
  "ownerContact": "+1-555-0000",
  "propertyAmt": 1500,
  "propertyImage": {...},
  "additionalInfo": "Description",
  "ownerName": "Jane Doe",
  "createdAt": Date,
  "updatedAt": Date
}
```

### Bookings Collection

```json
{
  "_id": ObjectId,
  "propertyId": ObjectId,
  "ownerID": ObjectId,
  "userID": ObjectId,
  "userName": "John Doe",
  "phone": "+1-555-0000",
  "bookingStatus": "Pending|Approved|Rejected",
  "createdAt": Date,
  "updatedAt": Date
}
```

---

## 📦 Build for Production

### **Frontend Build**

```bash
cd client
npm run build
# Output: dist/ folder ready for deployment
```

### **Backend Build**

```bash
cd server
# No build needed for Node.js
# Just ensure all dependencies are installed: npm install
```

---

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Set strong JWT_SECRET
- [ ] Use MongoDB Atlas instead of localhost
- [ ] Set correct CLIENT_URL for CORS
- [ ] Configure Cloudinary for image uploads
- [ ] Test all user flows locally
- [ ] Run `npm run build` for frontend
- [ ] Check console for warnings/errors
- [ ] Set NODE_ENV=production

See `DEPLOYMENT_GUIDE.md` for detailed deployment instructions.

---

## 📞 Support

For issues or questions:

1. Check DEPLOYMENT_GUIDE.md
2. Review error messages in browser console
3. Check server logs in terminal
4. Verify database connection
5. Test API endpoints with Postman

---

**Happy Coding! 🎉**

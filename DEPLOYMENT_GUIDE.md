# House Rent Application - Deployment Guide

## ✅ Changes Made for Production Readiness

### 1. **Frontend Configuration**

- ✅ Added `.env.local` for development API URL
- ✅ Updated `api.js` to use `VITE_API_URL` environment variable
- ✅ Production deployment will use `VITE_API_URL` from hosting platform

### 2. **Backend Configuration**

- ✅ Updated CORS to use `CLIENT_URL` environment variable
- ✅ Added request size limits (10MB)
- ✅ Created `.env.example` file for reference
- ✅ Secure JWT secret management

### 3. **Input Validation**

- ✅ Added email validation
- ✅ Added password validation (minimum 6 characters)
- ✅ Added phone number validation
- ✅ Added property data validation
- ✅ Added booking data validation

### 4. **Database Models**

- ✅ Added timestamps to Property schema
- ✅ Added timestamps to Booking schema
- ✅ Added enum validation for booking status
- ✅ Proper indexing for foreign keys

### 5. **File Uploads**

- ✅ Added file type validation (JPEG, PNG, WebP only)
- ✅ Added file size limit (5MB)
- ⚠️ **Still using local storage - needs cloud migration**

---

## 🚀 Deployment Steps

### **Step 1: Deploy Backend to Render.com (FREE)**

1. **Create Account**: Visit [render.com](https://render.com)
2. **Connect Git Repository**: Link your GitHub repo
3. **Create Web Service**:
   - Select your GitHub repo
   - Set build command: `npm install`
   - Set start command: `npm run start`

4. **Set Environment Variables** in Render:

   ```
   PORT=5000
   MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/house-rent
   JWT_SECRET=<generate-strong-secret>
   CLIENT_URL=https://your-frontend-url.vercel.app
   NODE_ENV=production
   ```

5. **Generate Strong JWT Secret**:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

---

### **Step 2: Deploy Database to MongoDB Atlas (FREE)**

1. **Create Account**: Visit [mongodb.com/atlas](https://mongodb.com/atlas)
2. **Create Cluster**: Select "Shared" (free tier)
3. **Create Database User**: Set username & password
4. **Get Connection String**: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/house-rent`
5. **Add IP Address**: Whitelist Render's IP or use 0.0.0.0/0 (less secure but works for demo)

**MongoDB Free Tier Features**:

- ✅ 512MB storage
- ✅ Pauses after 30 days of inactivity (but data is safe)
- ✅ Resume with one click
- ✅ Upgrade anytime when traffic increases

---

### **Step 3: Deploy Frontend to Vercel (FREE)**

1. **Connect Git**: Push to GitHub
2. **Import Project**: Visit [vercel.com](https://vercel.com) → Import Git Repo
3. **Set Environment Variables**:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```
4. **Deploy**: Vercel auto-deploys on every push

---

### **Step 4: Fix Image Upload (CRITICAL)**

**Current Issue**: Images stored locally won't persist

**Solution: Use Cloudinary (FREE tier)**

1. **Sign up**: [cloudinary.com](https://cloudinary.com)
2. **Get credentials**: Cloud Name, API Key, API Secret
3. **Install package**:

   ```bash
   npm install cloudinary multer-storage-cloudinary
   ```

4. **Update Upload Middleware**:

   ```javascript
   const cloudinary = require("cloudinary").v2;
   const { CloudinaryStorage } = require("multer-storage-cloudinary");

   cloudinary.config({
     cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
     api_key: process.env.CLOUDINARY_API_KEY,
     api_secret: process.env.CLOUDINARY_API_SECRET,
   });

   const storage = new CloudinaryStorage({
     cloudinary: cloudinary,
     params: {
       folder: "house-rent",
       allowed_formats: ["jpg", "png", "jpeg", "webp"],
     },
   });

   const upload = multer({ storage });
   ```

5. **Add to `.env`**:
   ```
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

---

## 📋 Deployment Checklist

### Backend (Render)

- [ ] Push code to GitHub
- [ ] Create Render web service
- [ ] Add environment variables
- [ ] Test API endpoints
- [ ] Verify database connection

### Database (MongoDB Atlas)

- [ ] Create free cluster
- [ ] Set database credentials
- [ ] Whitelist IP addresses
- [ ] Create collections (auto-created by Mongoose)

### Frontend (Vercel)

- [ ] Connect GitHub repo
- [ ] Set VITE_API_URL environment variable
- [ ] Build and deploy
- [ ] Test all user flows

### Security

- [ ] Generate strong JWT secret
- [ ] Set secure CORS origins
- [ ] Enable HTTPS (automatic on Render/Vercel)
- [ ] Don't commit `.env` file

---

## 🧪 Testing Before Deployment

### Local Testing

```bash
# Terminal 1 - Backend
cd server
npm install
npm run dev

# Terminal 2 - Frontend
cd client
npm install
npm run dev
```

### Test Cases

- [ ] User registration with validation
- [ ] User login
- [ ] Property listing
- [ ] Property creation (as owner)
- [ ] Property booking (as renter)
- [ ] Admin dashboard
- [ ] Image upload
- [ ] Update booking status
- [ ] Delete property

---

## 💡 Optimization Tips for Free Tier

1. **Database**: Use indexes on frequently queried fields
2. **Images**: Compress before upload (Cloudinary does this)
3. **Frontend**: Build with `npm run build` and test
4. **API**: Add rate limiting if needed

---

## 📞 Support & Troubleshooting

### MongoDB Won't Connect

- Check MONGO_URI format
- Verify IP whitelist in Atlas
- Ensure credentials are correct

### Images Not Uploading

- Implement Cloudinary (critical)
- Check multer configuration
- Verify file size limits

### CORS Errors

- Set correct CLIENT_URL
- Check frontend URL in environment
- Test with Postman if unsure

### Slow Performance

- Add database indexes
- Enable gzip compression
- Optimize image sizes

---

## 🔄 CI/CD Pipeline

**Automatic Deployment on Git Push**:

- Render: Auto-deploys on main branch push
- Vercel: Auto-deploys on Git push
- GitHub Actions: Can add custom workflows

---

## 📚 Next Steps

1. ✅ Implement Cloudinary for images
2. ✅ Add rate limiting (express-rate-limit)
3. ✅ Add API logging (morgan)
4. ✅ Set up error tracking (Sentry)
5. ✅ Add email notifications for bookings
6. ✅ Implement password reset email
7. ✅ Add admin email notifications

---

**Status**: Ready for deployment! 🚀

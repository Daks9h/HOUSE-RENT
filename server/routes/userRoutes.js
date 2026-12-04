const express = require("express");
const rateLimit = require("express-rate-limit");
const router = express.Router();
const {
  registerUser,
  authUser,
  getProperties,
  bookProperty,
  getRenterStats,
  getMyBookings,
  toggleSaveProperty,
  getSavedProperties,
  forgotPassword,
  resetPassword,
  submitContactForm,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const {
  validateRegisterInput,
  validateLoginInput,
  validateBookingInput,
  validateForgotPasswordInput,
  validateResetPasswordInput,
  validateContactInput,
} = require("../middleware/validationMiddleware");

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts from this IP, please try again after 15 minutes." },
});

// Public Access Routes
// Yeh routes koi bhi use kar sakta hai (Login/Signup/Browse/Forgot-Password/Contact)
router.post("/register", authLimiter, validateRegisterInput, registerUser);
router.post("/login", authLimiter, validateLoginInput, authUser);
router.post("/forgot-password", authLimiter, validateForgotPasswordInput, forgotPassword);
router.post("/reset-password/:token", authLimiter, validateResetPasswordInput, resetPassword);
router.post("/contact", authLimiter, validateContactInput, submitContactForm);
router.get("/properties", getProperties); // Renters can browse properties

// Protected Renter/User Routes
// Booking karne ke liye login (token) compulsory hai
router.post("/bookings", protect, validateBookingInput, bookProperty);
router.get("/stats", protect, getRenterStats);
router.get("/my-bookings", protect, getMyBookings);
router.post("/save-property/:id", protect, toggleSaveProperty);
router.get("/saved-ids", protect, getSavedProperties);

module.exports = router;

const express = require("express");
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

// Public Access Routes
// Yeh routes koi bhi use kar sakta hai (Login/Signup/Browse/Forgot-Password/Contact)
router.post("/register", validateRegisterInput, registerUser);
router.post("/login", validateLoginInput, authUser);
router.post("/forgot-password", validateForgotPasswordInput, forgotPassword);
router.post("/reset-password/:token", validateResetPasswordInput, resetPassword);
router.post("/contact", validateContactInput, submitContactForm);
router.get("/properties", getProperties); // Renters can browse properties

// Protected Renter/User Routes
// Booking karne ke liye login (token) compulsory hai
router.post("/bookings", protect, validateBookingInput, bookProperty);
router.get("/stats", protect, getRenterStats);
router.get("/my-bookings", protect, getMyBookings);
router.post("/save-property/:id", protect, toggleSaveProperty);
router.get("/saved-ids", protect, getSavedProperties);

module.exports = router;

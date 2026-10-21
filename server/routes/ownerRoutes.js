const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { attachCloudinaryImage } = require("../middleware/cloudinaryUpload");
const {
  addProperty,
  getMyProperties,
  getOwnerBookings,
  getOwnerStats,
  updateBookingStatus,
  deleteProperty,
  updateProperty,
} = require("../controllers/ownerController");
const { protect, ownerOnly } = require("../middleware/authMiddleware");
const { validatePropertyInput } = require("../middleware/validationMiddleware");

// Owner Routes
router.post(
  "/add-property",
  protect,
  ownerOnly,
  upload.single("propertyImage"),
  attachCloudinaryImage,
  validatePropertyInput,
  addProperty,
);
router.get("/my-properties", protect, ownerOnly, getMyProperties);
router.get("/bookings", protect, ownerOnly, getOwnerBookings);
router.get("/stats", protect, ownerOnly, getOwnerStats);
router.put("/update-status", protect, ownerOnly, updateBookingStatus);
router.delete("/property/:id", protect, ownerOnly, deleteProperty);
router.put(
  "/property/:id",
  protect,
  ownerOnly,
  validatePropertyInput,
  updateProperty,
);

module.exports = router;

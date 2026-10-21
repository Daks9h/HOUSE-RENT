const crypto = require("crypto");
const User = require("../models/UserSchema");
const Property = require("../models/PropertySchema");
const Booking = require("../models/BookingSchema");
const generateToken = require("../utils/generateToken");
const {
  sendPasswordResetEmail,
  sendContactFormEmail,
} = require("../utils/emailService");

// @desc Register new user
const registerUser = async (req, res) => {
  const { name, email, password, type } = req.body;

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedType = type.trim();

    if (normalizedType === "Admin") {
      return res
        .status(403)
        .json({ message: "Admin registration is not allowed" });
    }

    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
      type: normalizedType,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        type: user.type,
        token: generateToken(user._id, user.type),
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Auth user
const authUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        type: user.type,
        token: generateToken(user._id, user.type),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all properties
const getProperties = async (req, res) => {
  try {
    const properties = await Property.find({}).populate("ownerId", "name");
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Book a property
const bookProperty = async (req, res) => {
  const { propertyId, phone, userName } = req.body;

  try {
    const property = await Property.findById(propertyId);
    if (!property)
      return res.status(404).json({ message: "Property not found" });

    const booking = new Booking({
      propertyId,
      ownerID: property.ownerId,
      userID: req.user.id,
      userName,
      phone,
      bookingStatus: "Pending",
      createdAt: new Date(),
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Toggle Save property
const toggleSaveProperty = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const propertyId = req.params.id;

    const isSaved = user.savedProperties.includes(propertyId);
    if (isSaved) {
      user.savedProperties = user.savedProperties.filter(
        (id) => id.toString() !== propertyId,
      );
    } else {
      user.savedProperties.push(propertyId);
    }

    await user.save();
    res.json(user.savedProperties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get saved properties IDs
const getSavedProperties = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user.savedProperties || []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get renter stats
const getRenterStats = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const activeBookings = await Booking.countDocuments({
      userID: req.user.id,
      bookingStatus: "Approved",
    });
    const pendingRequests = await Booking.countDocuments({
      userID: req.user.id,
      bookingStatus: "Pending",
    });

    // Calculate total spent on Approved bookings
    const approvedBookings = await Booking.find({
      userID: req.user.id,
      bookingStatus: "Approved",
    }).populate("propertyId");
    const spentTotal = approvedBookings.reduce(
      (acc, curr) => acc + (curr.propertyId?.propertyAmt || 0),
      0,
    );

    const savedHouses = user.savedProperties ? user.savedProperties.length : 0;

    res.json({
      activeBookings,
      pendingRequests,
      spentTotal,
      savedHouses,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get renter's own bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userID: req.user.id })
      .populate("propertyId")
      .populate("ownerID", "name");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Send password reset email with token
const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    // For privacy/security, respond with success message even if email not found
    if (!user) {
      return res.status(200).json({
        message:
          "If an account with that email exists, password reset instructions have been sent.",
      });
    }

    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
    const resetUrl = `${clientUrl}/reset-password/${resetToken}`;

    await sendPasswordResetEmail(user.email, resetUrl);

    res.status(200).json({
      message:
        "If an account with that email exists, password reset instructions have been sent.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Reset password using token
const resetPassword = async (req, res) => {
  const { password } = req.body;
  const { token } = req.params;

  try {
    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        message: "Password reset token is invalid or has expired.",
      });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.status(200).json({
      message:
        "Password has been successfully updated. You can now log in.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Submit contact form
const submitContactForm = async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    await sendContactFormEmail({ name, email, subject, message });
    res.status(200).json({
      message:
        "Thank you! Your message has been received. Our team will get back to you shortly.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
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
};


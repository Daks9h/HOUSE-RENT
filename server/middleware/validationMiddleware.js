// Input Validation Middleware
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  // At least 6 characters, 1 uppercase, 1 number
  return password.length >= 6;
};

const validateRegisterInput = (req, res, next) => {
  const { name, email, password, type } = req.body;

  if (!name || !email || !password || !type) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (name.trim().length < 2) {
    return res
      .status(400)
      .json({ message: "Name must be at least 2 characters" });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  if (!validatePassword(password)) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters" });
  }

  if (!["Renter", "Owner"].includes(type)) {
    return res.status(400).json({ message: "Invalid user type" });
  }

  next();
};

const validateLoginInput = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  next();
};

const validatePropertyInput = (req, res, next) => {
  const {
    propertyType,
    propertyAdType,
    propertyAddress,
    ownerContact,
    propertyAmt,
  } = req.body;

  if (!propertyType || !propertyAdType || !propertyAddress || !ownerContact) {
    return res
      .status(400)
      .json({ message: "All required fields must be provided" });
  }

  if (propertyAmt && (isNaN(propertyAmt) || propertyAmt < 0)) {
    return res
      .status(400)
      .json({ message: "Property amount must be a valid positive number" });
  }

  if (!/^[\d\+\-\s\(\)]+$/.test(ownerContact)) {
    return res.status(400).json({ message: "Invalid contact number format" });
  }

  next();
};

const validateBookingInput = (req, res, next) => {
  const { propertyId, phone, userName } = req.body;

  if (!propertyId || !phone || !userName) {
    return res.status(400).json({ message: "All booking fields are required" });
  }

  if (!/^[\d\+\-\s\(\)]+$/.test(phone)) {
    return res.status(400).json({ message: "Invalid phone number format" });
  }

  if (userName.trim().length < 2) {
    return res
      .status(400)
      .json({ message: "User name must be at least 2 characters" });
  }

  next();
};

const validateForgotPasswordInput = (req, res, next) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  next();
};

const validateResetPasswordInput = (req, res, next) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ message: "New password is required" });
  }

  if (!validatePassword(password)) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters" });
  }

  next();
};

const validateContactInput = (req, res, next) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: "All contact fields are required" });
  }

  if (name.trim().length < 2) {
    return res.status(400).json({ message: "Name must be at least 2 characters" });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  if (subject.trim().length < 2) {
    return res.status(400).json({ message: "Subject must be at least 2 characters" });
  }

  if (message.trim().length < 5) {
    return res.status(400).json({ message: "Message must be at least 5 characters" });
  }

  next();
};

module.exports = {
  validateRegisterInput,
  validateLoginInput,
  validatePropertyInput,
  validateBookingInput,
  validateForgotPasswordInput,
  validateResetPasswordInput,
  validateContactInput,
};


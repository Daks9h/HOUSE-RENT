const multer = require("multer");

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    if (allowedTypes.has(file.mimetype)) {
      return cb(null, true);
    }

    return cb(new Error("Only JPEG, PNG, and WebP images are allowed"), false);
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});

module.exports = upload;

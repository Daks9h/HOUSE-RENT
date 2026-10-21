const { Readable } = require("stream");
const cloudinary = require("../config/cloudinary");

const uploadBufferToCloudinary = (buffer, folder) =>
  new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        return resolve(result);
      },
    );

    Readable.from(buffer).pipe(uploadStream);
  });

const attachCloudinaryImage = async (req, res, next) => {
  if (!req.file) {
    return next();
  }

  try {
    const result = await uploadBufferToCloudinary(
      req.file.buffer,
      "house-rent/properties",
    );

    req.propertyImage = {
      url: result.secure_url,
      publicId: result.public_id,
    };

    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = { attachCloudinaryImage };

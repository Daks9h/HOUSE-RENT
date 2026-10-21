const serverBaseUrl =
  import.meta.env.VITE_API_URL?.replace(/\/api$/, "") ||
  "http://localhost:5000";

export const getPropertyImageUrl = (propertyImage) => {
  if (!propertyImage) {
    return "";
  }

  if (typeof propertyImage === "string") {
    return propertyImage.startsWith("http")
      ? propertyImage
      : `${serverBaseUrl}/uploads/${propertyImage}`;
  }

  return (
    propertyImage.url ||
    propertyImage.secure_url ||
    propertyImage.path ||
    propertyImage.imageUrl ||
    ""
  );
};

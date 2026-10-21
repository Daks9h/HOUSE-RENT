# Production Checklist

- Set `MONGO_URI`.
- Set `JWT_SECRET`.
- Set `CLOUDINARY_CLOUD_NAME`.
- Set `CLOUDINARY_API_KEY`.
- Set `CLOUDINARY_API_SECRET`.
- Set `CLIENT_URL` to your live frontend URL.
- Run `npm run check:prod` before deploy.
- Create the first admin with `npm run seed:admin`.
- Remove any old local upload files from your server.

# First admin seed values

- `ADMIN_NAME`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

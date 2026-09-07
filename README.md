# 🌍 Wanderlust

Wanderlust is a full-stack travel listings web app inspired by Airbnb. Users can browse travel destinations, sign up and log in, create and manage their own listings with photos and a map location, and leave ratings and reviews on listings created by others.

Built with **Node.js**, **Express**, **MongoDB/Mongoose**, and server-rendered **EJS** views.

---

## ✨ Features

- **User authentication** — sign up, log in, log out (Passport.js + `passport-local-mongoose`), with session persistence and flash messages
- **Listings (CRUD)** — create, view, edit, and delete travel listings with a title, description, price, location, and country
- **Image uploads** — listing photos are uploaded and stored via Cloudinary (`multer-storage-cloudinary`)
- **Interactive maps** — each listing is geocoded and shown on a Mapbox map with a marker
- **Reviews & ratings** — logged-in users can leave a comment and a 1–5 star rating on a listing; only the author can delete their own review
- **Authorization** — only a listing's owner can edit/delete it; only a review's author can delete it
- **Server-side validation** — request bodies validated with Joi before hitting the database
- **Sessions in MongoDB** — sessions are stored via `connect-mongo` rather than in memory
- **Custom error handling** — centralized error middleware with a dedicated error view

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (v20.12.2) |
| Framework | Express 5 |
| Database | MongoDB with Mongoose |
| Templating | EJS + `ejs-mate` (layouts) |
| Auth | Passport.js (`passport-local`, `passport-local-mongoose`) |
| Sessions | `express-session` + `connect-mongo` |
| File uploads | Multer + Cloudinary |
| Maps/Geocoding | Mapbox SDK |
| Validation | Joi |
| Flash messages | `connect-flash` |

---

## 📁 Project Structure

```
Wanderlust/
├── app.js                # App entry point — Express setup, middleware, routes
├── cloudConfig.js         # Cloudinary + Multer storage config
├── middleware.js          # Auth guards, ownership checks, validation middleware
├── schema.js               # Joi validation schemas
├── controllers/            # Route handler logic
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
├── models/                 # Mongoose schemas
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── routes/                 # Express routers
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── init/                   # Sample/seed data
│   ├── data.js
│   └── index.js
├── utils/                  # Helpers (custom error class, async wrapper)
│   ├── ExpressError.js
│   └── wrapAsync.js
├── views/                  # EJS templates
│   ├── includes/
│   ├── layouts/
│   ├── listings/
│   └── users/
└── public/                 # Static assets (CSS, client-side JS)
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v20.12.2` (or compatible)
- A MongoDB database (local instance or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)
- A [Cloudinary](https://cloudinary.com/) account (for image uploads)
- A [Mapbox](https://www.mapbox.com/) access token (for maps/geocoding)

### 1. Clone the repo

```bash
git clone https://github.com/Het233/Wanderlust.git
cd Wanderlust
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root with the following:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEYS=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_access_token
```

### 4. (Optional) Seed the database

If `init/index.js` is set up as a seed script, populate the database with sample listings:

```bash
node init/index.js
```

### 5. Run the app

```bash
node app.js
```

The app will start on **http://localhost:8080**.

---

## 📌 Usage

1. Visit `/listings` to browse all travel destinations.
2. Sign up at `/signup`, then log in at `/login`.
3. Once logged in, create a new listing at `/listings/new` (add a title, description, price, location, country, and photo).
4. Open a listing to view it on the map and read/leave reviews.
5. Owners can edit or delete their own listings; review authors can delete their own reviews.

---

## 🗺️ Roadmap Ideas

- [ ] Search and filter listings by location, price, or category
- [ ] Wishlist/favorites for users
- [ ] Pagination for the listings index
- [ ] Booking/date-range functionality
- [ ] Deploy to a live host (Render/Railway/Vercel) with Atlas + Cloudinary configured

---

## 📄 License

ISC (see `package.json`). Update this section if you choose a different license.

---

## 🙌 Acknowledgements

Built as a learning project to practice full-stack development with the Express + MongoDB + EJS stack, including auth, file uploads, and third-party API integration (Cloudinary, Mapbox).

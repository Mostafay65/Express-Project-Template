# Express Project Template

Starter backend for Node.js APIs built with Express 5, MongoDB, and JWT authentication. It includes user accounts, email verification, Google sign-in, Cloudinary uploads, Pug views, and common production middleware (Helmet, rate limiting, CORS, sanitization).

Use this repo as a base for a new service: clone it, fill in environment variables, and start adding your own models and routes.

## Features

- Email/password signup, login, logout, and JWT access + refresh tokens
- Email verification and password reset codes (Mailtrap in development, Gmail SMTP in production)
- Google OAuth token login
- Current-user and admin user APIs
- Profile picture uploads to Cloudinary
- Pug pages for home and in-app API docs
- Global error handling and request sanitization

## Tech stack

| Layer | Tools |
| --- | --- |
| Runtime | Node.js (ES modules) |
| API | Express 5 |
| Database | MongoDB + Mongoose |
| Auth | JSON Web Tokens, bcrypt, cookies |
| Email | Nodemailer, Mailtrap, Gmail SMTP |
| Files | Multer, Cloudinary |
| Views | Pug |
| Security | Helmet, CORS, rate limit, mongo-sanitize, xss-clean |

## Requirements

- Node.js 18 or later (LTS recommended)
- npm
- A MongoDB database (local or Atlas)
- Optional: Mailtrap, Gmail SMTP, Cloudinary, and a Google OAuth client if you use those features

## Setup

1. Clone the repository:

```bash
git clone https://github.com/Mostafay65/Express-Project-Template.git
cd Express-Project-Template
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root (see [Environment variables](#environment-variables)).

4. Start the development server:

```bash
npm start
```

The API listens on `PORT` from `.env`, or **3000** if that is not set. You should see:

```text
DB connection successful!
App running on port 3000...
```

Then open:

- Home: [http://localhost:3000](http://localhost:3000)
- API docs page: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

Production-style run (sets `NODE_ENV=production`):

```bash
npm run start:prod
```

## Environment variables

Create `.env` in the project root. Do not commit it; it is already gitignored.

```env
NODE_ENV=development
PORT=3000
CONNECTION_STRING=mongodb://127.0.0.1:27017/express-project-template

ACCESS_TOKEN_SECRET=replace-with-a-long-random-string
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_SECRET=replace-with-another-long-random-string
REFRESH_TOKEN_EXPIRES_IN=7d
REFRESH_TOKEN_COOKIE_EXPIRES_IN=7

EMAIL_FROM="Your App <noreply@example.com>"
MAILTRAP_USERNAME=
MAILTRAP_PASSWORD=
SMTP_USER=
SMTP_PASS=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

GOOGLEAPIS_USERINFO=https://www.googleapis.com/oauth2/v3/userinfo
```

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | `development` or `production`. Controls Morgan logging, cookie flags, error detail, and which mail transport is used. |
| `PORT` | HTTP port. Defaults to `3000`. |
| `CONNECTION_STRING` | MongoDB connection URI. |
| `ACCESS_TOKEN_SECRET` / `ACCESS_TOKEN_EXPIRES_IN` | Signs short-lived API access tokens. |
| `REFRESH_TOKEN_SECRET` / `REFRESH_TOKEN_EXPIRES_IN` | Signs refresh tokens. |
| `REFRESH_TOKEN_COOKIE_EXPIRES_IN` | Refresh cookie lifetime in **days**. |
| `EMAIL_FROM` | From address on outgoing mail. |
| `MAILTRAP_USERNAME` / `MAILTRAP_PASSWORD` | Development SMTP (Mailtrap). |
| `SMTP_USER` / `SMTP_PASS` | Production Gmail SMTP credentials. |
| `CLOUDINARY_*` | Image uploads for profile pictures. |
| `GOOGLEAPIS_USERINFO` | Google userinfo endpoint used by `/api/v1/auth/google/token`. |

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Runs `nodemon server.js` for local development. |
| `npm run start:prod` | Same, with `NODE_ENV=production`. |
| `npm run debug` | Starts the app with `ndb`. |
| `npm run watch:js` / `npm run build:js` | Bundles `public/js/index.js` with Parcel into `public/js/bundle.js`. |

## Project structure

```text
app.js                 Express app, middleware, and route mounting
server.js              MongoDB connection and HTTP server
configurations/        CORS and other app config
controllers/           Request handlers (auth, users, errors)
helpers/               Shared constants (roles, HTTP status text)
middleware/            Auth, uploads, role checks
models/                Mongoose schemas
routes/                Route definitions
services/              Email and Google helpers
utilities/             Errors, JWT helpers, query features
views/                 Pug templates
public/                Static CSS/JS
```

## API overview

All JSON APIs live under `/api/v1`. Protected routes expect an access token (typically `Authorization: Bearer <token>`). Refresh tokens are also stored in an httpOnly `jwt` cookie.

### Auth — `/api/v1/auth`

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| POST | `/signup` | No | Create an account (`email`, `fullName`, `password`, optional `phoneNumber`, `location`, `profilePicture`) |
| POST | `/login` | No | Sign in with email and password |
| POST | `/verifyemail/:code` | No | Confirm email with the verification code |
| POST | `/resendcode` | No | Resend the verification code |
| GET | `/refresh` | Cookie | Issue a new access token |
| POST | `/forgotpassword` | No | Request a password reset code |
| PATCH | `/resetpassword/:code` | No | Set a new password |
| POST | `/google/token` | No | Sign in with `{ "googleAccessToken": "..." }` |
| PATCH | `/updateemail` | Yes | Change email |
| PATCH | `/updatepassword` | Yes | Change password |
| POST | `/logout` | Yes | Sign out |

### Users — `/api/v1/users`

All user routes require a valid access token. Admin routes also require the `ADMIN` role.

| Method | Path | Who | Description |
| --- | --- | --- | --- |
| GET | `/me` | User | Current profile |
| PATCH | `/me` | User | Update profile (multipart field `profilePicture` for images) |
| DELETE | `/me` | User | Delete own account (password check) |
| GET | `/` | Admin | List users |
| GET / PATCH / DELETE | `/:id` | Admin | Manage a user by id |

## Auth notes

- Signup creates a user with role `USER` and email status `awaitingVerification`.
- Successful login returns `accessToken` and `refreshToken` in the JSON body and sets the refresh cookie.
- User roles are `USER` and `ADMIN` (`helpers/roles.js`).

## License

ISC. See `package.json`.

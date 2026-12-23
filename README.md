# WritoRCC: Resume Builder Server

This is the backend for [WritoRCC](https://resume-builder-client-theta.vercel.app), a resume, CV and cover letter builder. It has two services:

| Service | Folder | Purpose | Live URL |
|---|---|---|---|
| API | `/` | Users, articles, bookings, payments, quiz and chat history | https://resume-builder-server-zw6x.onrender.com |
| Socket | `/Socket` | Real-time chat | https://resume-builder-socket.onrender.com |

**[Live site](https://resume-builder-client-theta.vercel.app)** · **[Client repository](https://github.com/shariarhossain17/Resume_Builder-Client)**

> Opening the socket URL in a browser shows `Cannot GET /`. That is expected, because it only handles Socket.IO connections.

## Tech stack

Node.js, Express, MongoDB, Socket.IO, Stripe, JSON Web Tokens and Firebase Authentication. Hosted on Render.

## Getting started

You need [Node.js 24](https://nodejs.org), a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and a [Stripe](https://stripe.com) test key.

### 1. Install

```bash
git clone https://github.com/shariarhossain17/resume-builder-server.git
cd resume-builder-server
npm install
npm install --prefix Socket
```

### 2. Add environment variables

Create a `.env` file in the root folder. Never commit it.

```env
RESUME_BUILDER=your_mongodb_username
RESUME_BUILDER_PASS=your_mongodb_password
JWT_TOKEN=a_long_random_string
PAYMENT_API_KEY=your_stripe_secret_key
```

| Variable | Required | Description |
|---|---|---|
| `RESUME_BUILDER` | Yes | MongoDB username |
| `RESUME_BUILDER_PASS` | Yes | MongoDB password, URL-encoded if it has special characters |
| `JWT_TOKEN` | Yes | Secret used to sign login tokens |
| `PAYMENT_API_KEY` | Yes | Stripe secret key |
| `FIREBASE_PROJECT_ID` | No | Firebase project used by the client. Defaults to `resume-builder-f6311` |
| `API_URL` | No | Socket only. API used to check logins. Defaults to the live API |
| `PORT` | No | Defaults to `5000` for the API and `8800` for the socket |

To use your own cluster, change the hostname in `uri` in `src/config/db.js`, and allow your IP address under **Network Access** in Atlas.

### 3. Run

Start each service in its own terminal:

```bash
npm start                  # API on http://localhost:5000
npm start --prefix Socket  # Socket on http://localhost:8800
```

The API is ready when it prints `db-connect`. Use `npm run start-dev` to restart on file changes.

To test chat locally, add `http://localhost:3000` to `origin` in `Socket/app.js`, and start the socket with `API_URL=http://localhost:5000`.

## Project structure

```text
├── index.js           Connects to the database and starts the API
├── src/
│   ├── app.js         Express app setup
│   ├── config/        Database, Stripe and Node compatibility
│   ├── middleware/    Login, admin and error handling
│   ├── routes/        URLs and who can access them
│   ├── controllers/   The logic for each route
│   └── utils/         Shared helpers
├── Socket/app.js      Real-time chat server
└── render.yaml        Render deployment settings
```

To add an endpoint, write its function in `controllers/` and add its URL in the matching file in `routes/`. New route files also need a line in `routes/index.js`.

## Login and roles

1. The client signs in with Firebase and sends the Firebase ID token to `PUT /users/:email`.
2. The server checks the token, saves the user and returns its own token.
3. The client sends that token as `Authorization: Bearer <token>` on protected routes.

Roles are stored in the `users` collection of the `Resume_Builder` database:

| Role | Field |
|---|---|
| Admin | `role: "admin"` |
| Expert | `writer: "expert"` |
| User | Neither field set |

Set the first admin directly in MongoDB. Admins can then manage other roles from the dashboard.

## API reference

**Access:** Public = no login, User = login token, Admin = login token from an admin, Firebase = Firebase ID token, Self = login token, own data only.

### Users and roles

| Method | Route | Access | Description |
|---|---|---|---|
| PUT | `/users/:email` | Firebase | Save the user and get a login token |
| GET | `/user/:email` | Public | Get a user |
| GET | `/single/user/:email` | User | Get a user |
| GET | `/all-users` | User | List users |
| GET | `/me` | User | Get the logged-in user |
| PATCH | `/profile/update/:email` | Self | Update name and number |
| PATCH | `/user/image/:email` | Self | Update a profile photo |
| GET | `/admin` | Admin | List users, filtered by query such as `?role=admin` |
| GET | `/admin/:email` | User | Check if a user is an admin |
| PUT | `/users/admin/:email` | Admin | Make a user an admin |
| PATCH | `/remove-admin/:email` | Admin | Remove an admin |
| GET | `/expert` | User | List users, filtered by query such as `?writer=expert` |
| GET | `/expert/:email` | Public | Check if a user is an expert |
| PUT | `/users/expert/:email` | Admin | Make a user an expert |
| PATCH | `/remove-expert/:email` | Admin | Remove an expert |

### Articles and reviews

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/all-blog` | Public | List articles, newest first |
| GET | `/blog/:id` | Public | Get an article |
| GET | `/blogs/:email` | User | List articles by author |
| POST | `/blogs` | User | Create an article |
| PATCH | `/blog/:id` | User | Update an article |
| DELETE | `/blogs/:id` | User | Delete an article |
| PUT | `/like/:userId` | User | Like an article |
| PUT | `/unlike/:userId` | User | Remove a like |
| GET | `/reviews` | Public | List reviews |
| POST | `/reviews` | User | Add a review |

### Services and payments

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/services` | Public | List services |
| GET | `/services/:id` | Public | Get a service |
| POST | `/booking` | Public | Book a service |
| GET | `/order/:email` | User | List a user's bookings |
| GET | `/booking-service` | Admin | List all bookings |
| PATCH | `/paidstatus/:id` | Admin | Update a booking's payment status |
| POST | `/create-payment-intent` | User | Start a Stripe payment |

### Documents and quiz

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/edit-resume/:email` | Public | Save a resume |
| PUT | `/coverLetterInfo/:email` | User | Save cover letter details |
| GET | `/coverLetterInfo/:email` | User | Get cover letter details |
| GET | `/quiz` | Public | List quiz questions |
| POST | `/addQuiz` | User | Add a quiz question |
| PUT | `/quiz/:email` | User | Save a quiz result |
| GET | `/quizResult/:email` | User | Get a user's result |
| GET | `/quizResult` | User | Get the top 20 results |

### Chat

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/admin/chat/:id` | Self | List a user's chats |
| GET | `/admin/chat/find/:firstId/:secondId` | Self | Find the chat between two users |
| POST | `/admin/chat` | User | Start a chat |
| GET | `/message/:chatId` | Self | List messages in a chat |
| POST | `/message` | Self | Save a message |
| GET | `/conversationuser/:id` | User | Get a chat participant's name and photo |

## Socket events

Connect with the login token: `io(url, { auth: { token } })`. Messages are delivered only to members of the chat.

| Event | Direction | Description |
|---|---|---|
| `get-users` | Server to client | Updated list of online users |
| `send-message` | Client to server | Send a message |
| `recived-message` | Server to client | Receive a message |

## Deployment

`render.yaml` defines both services for [Render](https://render.com):

1. In Render, choose **New → Blueprint** and select this repository.
2. Enter the MongoDB and Stripe values when asked. Render generates `JWT_TOKEN`.
3. In Atlas, allow connections from Render under **Network Access**.
4. Add your site's URL to `origin` in `Socket/app.js`.

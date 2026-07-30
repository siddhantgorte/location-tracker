# TrackSphere

TrackSphere is a real-time location-sharing application that lets authenticated users broadcast their live location on an interactive map and view other active users instantly. The project combines React, TypeScript, Express, Socket.IO, Kafka, and MongoDB to demonstrate a practical event-driven architecture for real-time tracking.

## Project Overview

TrackSphere is designed for scenarios where users need to share their current position in real time, such as delivery tracking, field operations, ride coordination, or team presence monitoring. The app supports:

- Secure sign-in with Clerk-based authentication
- Real-time location updates over WebSockets
- Map rendering with Leaflet
- Event-driven processing with Kafka
- Persistent storage of location history in MongoDB

## Tech Stack

### Client
- React + TypeScript
- Vite
- Leaflet + React Leaflet
- Socket.IO Client
- Clerk React SDK

### Server
- Node.js + Express + TypeScript
- Socket.IO
- Mongoose
- KafkaJS
- Clerk backend SDK

## Project Structure

```text
.
├── client/              # React frontend
├── server/              # Express backend
├── docker-compose.yml   # Kafka container setup
└── README.md            # Project documentation
```

## Prerequisites

Before running the project, make sure you have:

- Node.js 18 or newer
- npm or pnpm
- Docker Desktop for running Kafka
- A MongoDB instance or connection string
- A Clerk account with API keys

## Setup Steps

### 1. Install dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 2. Start Kafka with Docker

```bash
docker compose up -d
```

### 3. Start the backend

```bash
cd server
npm run dev
```

The API and socket server will run on http://localhost:5000.

### 4. Start the frontend

```bash
cd client
npm run dev
```

The frontend will be available on the Vite dev server URL, typically http://localhost:5173.

### 5. Verify the app

- Open the frontend in your browser
- Sign in with Clerk
- Allow browser location permissions
- Start sharing your location

## Environment Variables

### Server
Create a .env file inside the server folder:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
CLERK_SECRET_KEY=your_clerk_secret_key
```

### Client
Create a .env file inside the client folder:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

## OIDC Auth Setup

TrackSphere uses Clerk for authentication. Clerk is built around OpenID Connect (OIDC), so the app can securely verify user identity for both HTTP requests and Socket.IO connections.

### Clerk configuration

1. Create a Clerk application in the Clerk dashboard.
2. Enable the sign-in methods you want to support (email, Google, etc.).
3. Copy the publishable key and secret key.
4. Add the keys to the environment files shown above.
5. In the Clerk dashboard, configure allowed redirect and callback URLs for local development:
   - http://localhost:5173
   - http://localhost:5000

### How auth is used

- The frontend obtains a Clerk token and passes it to the Socket.IO connection.
- The backend verifies that token before accepting a socket connection.
- Authenticated requests to protected routes also use Clerk middleware.

## Socket Event Flow

The real-time location flow is handled through Socket.IO:

1. The client connects to the server with a Clerk token.
2. The server validates the token using Clerk middleware.
3. When the browser sends a location update, the client emits `location:update`.
4. The server validates the payload and processes it.
5. The server broadcasts the latest position with `location:broadcast` to connected clients.
6. When a user disconnects, the server notifies others with `user:offline`.

## Kafka Event Flow

Kafka is used to decouple location processing from real-time delivery:

1. The server receives a location update and publishes it to the Kafka topic `location-updates`.
2. A socket consumer reads the event and broadcasts it to connected clients.
3. A database consumer reads the same event and stores it in MongoDB.
4. The app keeps both a live feed and a persisted history of location updates.

## Demo Video

Demo video: https://github.com/siddhantgorte/tracksphere

> Replace this placeholder with the public link to your recorded demo video.

## Assumptions and Limitations

- The app assumes a single backend instance for local development and demo purposes.
- Browser geolocation permission is required for location sharing to work.
- Kafka and MongoDB must be running before the server starts.
- The current implementation focuses on live updates and basic persistence rather than advanced geofencing, analytics, or multi-region scaling.
- Socket connections are intended for local or controlled environments and may need additional production hardening for scale and security.

## Health Check

The backend exposes a simple health endpoint:

```bash
curl http://localhost:5000/health
```

## License

This project is licensed under the ISC License.

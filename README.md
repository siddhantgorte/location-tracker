# TrackSphere

TrackSphere is a real-time location tracking and map-sharing application built with React, TypeScript, Express, Socket.IO, Kafka, and MongoDB. It allows authenticated users to share their live location and view others on an interactive map.

## Features

- Real-time location updates over WebSockets
- Interactive map view using Leaflet
- Authentication with Clerk
- REST and socket-based backend services
- Kafka-based event processing for scalable messaging
- MongoDB-backed persistence for location data

## Tech Stack

### Client
- React + TypeScript
- Vite
- Leaflet + React Leaflet
- Socket.IO Client
- Clerk authentication

### Server
- Node.js + Express + TypeScript
- Socket.IO
- Mongoose
- KafkaJS
- Clerk backend integration

## Project Structure

```text
.
├── client/              # React frontend
├── server/              # Express backend
├── docker-compose.yml   # Kafka container setup
```

## Prerequisites

Before running the project, make sure you have:

- Node.js 18+ installed
- npm or pnpm
- Docker Desktop (for running Kafka)
- A MongoDB instance or connection string
- A Clerk account and API keys

## Environment Variables

### Server
Create a `.env` file inside the `server` folder:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
CLERK_SECRET_KEY=your_clerk_secret_key
```

### Client
Create a `.env` file inside the `client` folder:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

## Getting Started

### 1. Install dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 2. Start Kafka

```bash
docker compose up -d
```

### 3. Start the backend

```bash
cd server
npm run dev
```

The server will start on `http://localhost:5000`.

### 4. Start the frontend

```bash
cd client
npm run dev
```

The client will open on the Vite dev server URL, usually `http://localhost:5173`.

## Available Scripts

### Server
```bash
npm run dev    # start development server with tsx watch
npm run build  # compile TypeScript to dist
npm start      # run compiled server
```

### Client
```bash
npm run dev    # start Vite development server
npm run build  # build production bundle
npm run preview # preview production build locally
```

## Health Check

The backend exposes a simple health endpoint:

```bash
curl http://localhost:5000/health
```

## Notes

- Kafka is used for event-driven communication and processing.
- Socket.IO powers the live location feed between clients and the server.
- Clerk handles user authentication and session management.

## License

This project is licensed under the ISC License.

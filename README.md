# Event Management API

This is a REST API for managing events and user registrations using Node.js, Express, and MongoDB.

## Setup Instructions

1. Clone the repo: `git clone https://github.com/T-Lak23/event-management-node.git`
2. Install dependencies: `npm install`
3. Create `.env` with `MONGO_URI=your-mongo-uri` and `PORT=3000`
4. Run: `npm run dev`
5. API base: http://localhost:3000/api

## API Description

### Users

- **POST /api/users/create-user**: Create user. Body: `{ "name": "John Doe", "email": "john@example.com" }`. Returns `{ " message: "New user created", userId": "..." }`

### Events

- **POST /api/events/create-event**: Create event. Body: `{ "title": "Concert", "date": "2025-10-20T14:00:00Z", "location": "NYC", "capacity": 500 }`. Returns `{ " message: "New event creaetd", eventId": "..." }`
- **GET /api/events/:id**: Get event details including registered users.
- **POST /api/events/register/:id**: Register. Body: `{ "userId": "..." }`. Success: 200.
- **POST /api/events/cancel/:id**: Cancel. Body: `{ "userId": "..." }`. Success: 200.
- **GET /api/future-events**: List future events, sorted by date then location.
- **GET /api/events/stats/:id**: Get stats: totalRegistrations, remainingCapacity, percentageUsed.

## Example Requests/Responses

### Create User

Request: POST /api/users
Body: `{ "name": "Alice", "email": "alice@example.com" }`
Response: 201 `{ "userId": "670e1234567890abcdef1234" }`

### Create Event

Request: POST /api/events/create-event
Body: `{ "title": "Workshop", "date": "2025-11-01T10:00:00Z", "location": "Boston", "capacity": 100 }`
Response: 201 `{ " message: "New event creaetd", eventId": "670e567890abcdef5678" }`

### Register

Request: POST /api/events/register/670e567890abcdef5678
Body: `{ "userId": "670e1234567890abcdef1234" }`
Response: 200 `{ "message": "Registered successfully" }`

### Error Example (Full Event)

Response: 400 `{ "message": "Event is full" }`

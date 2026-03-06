# Microservices Authentication API

A scalable microservices architecture for user authentication and profile management using Express.js, TypeScript, and MongoDB.

## Architecture

- **API Gateway** (Port 5000): Handles incoming requests, rate limiting, CORS, and proxies to services.
- **Auth Service** (Port 5001): Manages user registration and login with JWT tokens.
- **User Service** (Port 5002): Handles user profile operations (get/update), protected by JWT.

## Features

- User registration and login
- JWT-based authentication
- Protected user profile endpoints
- Rate limiting and security headers
- Docker containerization
- MongoDB integration

## Prerequisites

- Docker and Docker Compose
- Node.js 20+ (for local development)

## Quick Start

1. **Clone the repository** (if applicable) and navigate to the project directory.

2. **Set up environment variables**:
   - Copy `.env` and update MongoDB URI and secrets as needed.

3. **Run with Docker**:
   ```bash
   docker compose up --build
   ```

4. **Test the API**:
   - Health check: `curl http://localhost:5000/health`
   - Register: `curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"pass123"}'`
   - Login: `curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"pass123"}'`
   - Get profile (use token from login): `curl -X GET http://localhost:5000/api/users/me -H "Authorization: Bearer <token>"`

## Local Development

1. Install dependencies: `npm install`
2. Start services individually:
   - Auth: `npm run start:auth`
   - User: `npm run start:user`
   - Gateway: `npm run start:gateway`
3. Or use Docker for all.

## API Endpoints

### Gateway (http://localhost:5000)
- `GET /health` - Health check
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/users/me` - Get user profile (requires JWT)
- `PUT /api/users/me` - Update user profile (requires JWT)

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT signing
- `JWT_EXPIRE` - Token expiration (e.g., 7d)
- Service ports and URLs as defined in `.env`

## Technologies

- **Backend**: Express.js, TypeScript
- **Database**: MongoDB with Mongoose
- **Auth**: JWT, bcryptjs
- **Containerization**: Docker, Docker Compose
- **Security**: Helmet, CORS, Rate Limiting

## Contributing

- Follow TypeScript conventions and async/await patterns.
- Add new routes in respective service models/.
- Update this README for new features.

## License

[Add license if applicable]
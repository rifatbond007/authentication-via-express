# Auth API - Microservices Application

A Node.js/TypeScript microservices authentication system with Express, MongoDB, and JWT.

## Architecture

```
                ┌─────────────┐
                │   Gateway   │
                │  (Port 5000)│
                └──────┬──────┘
                       │
         ┌─────────────┴─────────────┐
         │                           │
         ▼                           ▼
┌─────────────────┐       ┌─────────────────┐
│  Auth Service   │       │  User Service   │
│   (Port 5001)   │       │   (Port 5002)   │
└────────┬────────┘       └─────────────────┘
         │
         ▼
┌─────────────────┐
│     MongoDB     │
└─────────────────┘
```

## Services

- **gateway** (Port 5000) - API Gateway using express-http-proxy
- **auth-service** (Port 5001) - Authentication (register/login with JWT)
- **user-service** (Port 5002) - User management

## Prerequisites

- Node.js 18+
- MongoDB (local or remote)
- Docker & Docker Compose (optional)

## Quick Start

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (see `.env.example`):
```bash
cp .env.example .env
```

3. Start MongoDB:
```bash
# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

4. Start services:
```bash
# Terminal 1 - Auth Service
npm run start:auth

# Terminal 2 - User Service
npm run start:user

# Terminal 3 - Gateway
npm run start:gateway
```

> **Note**: Default ports are: Gateway=5000, Auth=5001, User=5002

### Docker Compose

```bash
docker-compose up --build
```

## API Endpoints

### Auth Service (Port 5000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |

### User Service (Port 5001)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get user by ID |

### Gateway (Port 5000)

Proxies requests to appropriate services:
- `/api/auth/*` → auth-service:5001
- `/api/users/*` → user-service:5002

## Commands

```bash
# Build TypeScript
npm run build

# Run all tests
npm test

# Run a single test file
npm test -- auth.controller.test.ts

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Lint code
npm run lint

# Fix linting issues
npm run lint -- --fix
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/auth_api |
| JWT_SECRET | JWT signing secret | your-secret-key |
| JWT_EXPIRE | Token expiration | 7d |
| PORT | Service port | 5000/5001/5002 |

## Project Structure

```
.
├── services/
│   ├── auth-service/
│   │   ├── config/
│   │   ├── models/
│   │   └── server.ts
│   └── user-service/
│       ├── config/
│       ├── models/
│       └── server.ts
├── gateway/
│   └── server.ts
├── jest.config.js
├── .eslintrc.json
└── package.json
```

---

# Developer Guidelines

This section provides coding guidelines for developers working in this repository.

## Code Style Guidelines

### TypeScript Configuration

- **Strict mode** is enabled in tsconfig.json
- Use explicit types; avoid `any` except when absolutely necessary
- Enable `esModuleInterop` for cleaner imports

### Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Files | kebab-case | `auth.controller.ts` |
| Interfaces/Types | PascalCase | `IUser`, `AuthRequest` |
| Classes | PascalCase | `UserService` |
| Variables/Functions | camelCase | `generateToken`, `userData` |
| Constants | SCREAMING_SNAKE | `JWT_SECRET`, `MAX_RETRIES` |
| Enums | PascalCase | `UserRole.Admin` |

### Imports

Order imports in groups (separate with blank lines):

1. External libraries (Node, Express, Mongoose)
2. Internal modules (relative imports)
3. Types/interfaces

```typescript
// 1. External
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

// 2. Internal
import User from './auth.model';
import connectDB from '../config/db';

// 3. Types
import { IUser } from '../interfaces/user.interface';
```

### Async Controllers

All Express controllers return `Promise<void>` and use try/catch:

```typescript
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    // ... logic
    res.status(201).json({ data });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
```

### Error Handling

- Use try/catch in async route handlers
- Return appropriate HTTP status codes:
  - `400` for bad request / validation errors
  - `401` for unauthorized
  - `404` for not found
  - `500` for server errors
- Log errors for debugging: `console.error(error.message)`
- Never expose internal error details to clients in production

### Mongoose Models

- Define TypeScript interfaces extending `Document`
- Use descriptive schema options
- Enable timestamps

```typescript
export interface IUser extends Document {
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  }
}, { timestamps: true });
```

### JWT Usage

- Sign tokens with environment variable `JWT_SECRET`
- Set expiration with `JWT_EXPIRE`
- Always convert `ObjectId` to string when signing

```typescript
const generateToken = (id: string): string => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET as string,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};
```

### Environment Variables

Required in `.env`:
```
MONGODB_URI=mongodb://localhost:27017/auth_api
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
PORT=5000
```

Use `.env.example` as template for new variables.

### General Formatting

- Use **single quotes** for strings
- Use **2-space indentation**
- Add semicolons at statement end
- Use meaningful variable names
- Keep functions small and focused (single responsibility)
- Comment complex logic; avoid obvious comments

## Testing Guidelines

- Place tests in `__tests__/` folders next to source files
- Use `.test.ts` suffix
- Follow naming: `auth.controller.test.ts`
- Use Jest syntax with `describe`/`it` blocks
- Mock external dependencies (MongoDB, JWT)

```typescript
import jwt from 'jsonwebtoken';

jest.mock('jsonwebtoken');

describe('Auth Controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should register a new user', async () => {
    // test implementation
  });
});
```

## Docker Guidelines

- Each service has its own `Dockerfile`
- Use multi-stage builds for production
- Expose only necessary ports
- Set proper `NODE_ENV`

## Common Pitfalls to Avoid

1. **Don't use `any` unless absolutely necessary** - prefer `unknown` and type guards
2. **Don't forget `await` in async functions** - leads to unhandled promises
3. **Don't expose sensitive data in errors** - use generic messages in production
4. **Don't hardcode configuration** - use environment variables
5. **Don't forget to handle async errors** - Express won't catch them automatically

## License

MIT

# Node.js TypeScript Backend Setup

A modern, production-ready Node.js backend setup with TypeScript, JWT authentication, PostgreSQL database, and comprehensive validation.

## 🚀 Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT (Access & Refresh tokens)
- **Validation**: Zod schemas
- **Password Hashing**: bcryptjs
- **Code Quality**: ESLint + Prettier
- **Package Manager**: PNPM

## 📁 Project Structure

```
src/
├── config/
│   └── index.ts              # Environment configuration
├── controllers/
│   └── auth.controller.ts    # Authentication logic
├── db/
│   ├── drizzle.config.ts     # Drizzle configuration
│   ├── index.ts              # Database connection
│   └── schema/
│       ├── index.ts          # Schema exports
│       └── users.ts          # User table schema
├── middlewares/
│   ├── auth.ts               # JWT middleware
│   └── errorHandler.ts       # Global error handler
├── routes/
│   ├── index.ts              # Route exports
│   └── auth.routes.ts        # Authentication routes
├── utils/
│   ├── asyncHandler.ts       # Async wrapper utility
│   ├── CustomErrorHandler.ts # Custom error classes
│   ├── formatError.ts        # Error formatting
│   └── ResponseHandler.ts    # Response formatting
├── validators/
│   └── auth/
│       ├── login.schema.ts   # Login validation
│       └── register.schema.ts # Registration validation
├── types.d.ts                # Global type definitions
└── index.ts                  # Application entry point
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd node-backend-setup
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Environment Setup**
   
   Copy the sample environment file and configure:
   ```bash
   cp .env.sample .env
   ```
   
   Update `.env` with your configuration:
   ```env
   PORT=3000
   FRONTEND_URL=http://localhost:3000
   ACCESS_SECRET=your_access_token_secret_key_here
   REFRESH_SECRET=your_refresh_token_secret_key_here
   DB_URL=postgresql://username:password@localhost:5432/database_name
   ```

4. **Database Setup**
   
   Generate and run migrations:
   ```bash
   pnpm db:generate
   pnpm db:migrate
   ```

## 🚀 Getting Started

### Development
```bash
pnpm dev
```
Starts the development server with hot reload using tsx.

### Production
```bash
# Build the project
pnpm build

# Start production server
pnpm start
```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server with hot reload |
| `pnpm start` | Start production server |
| `pnpm build` | Build TypeScript to JavaScript |
| `pnpm lint` | Run ESLint on source files |
| `pnpm lint:fix` | Fix ESLint errors automatically |
| `pnpm format` | Format code with Prettier |
| `pnpm format:check` | Check code formatting |
| `pnpm db:generate` | Generate database migrations |
| `pnpm db:migrate` | Run database migrations |

## 🔐 Authentication API

### Endpoints

#### Register User
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "StrongPass123!",
  "confirm_password": "StrongPass123!"
}
```

**Password Requirements:**
- Minimum 8 characters, maximum 128 characters
- At least one uppercase letter
- At least one lowercase letter  
- At least one number
- At least one special character (@$!%*?&)

#### Login User
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "StrongPass123!"
}
```

#### Logout User
```http
GET /api/v1/auth/logout
Authorization: Bearer <access_token>
```

#### Refresh Token
```http
GET /api/v1/auth/refresh
Cookie: refreshToken=<refresh_token>
```

### Response Format

All API responses follow this structure:
```json
{
  "statusCode": 200,
  "message": "Success message",
  "data": {
    // Response data
  }
}
```

### Authentication Flow

1. **Registration/Login**: Returns user data with access token in response and sets HTTP-only cookies for both access and refresh tokens
2. **Token Expiry**: Access token expires in 1 hour, refresh token in 7 days  
3. **Token Storage**: Tokens are stored as secure HTTP-only cookies
4. **Protected Routes**: Use the auth middleware to protect routes
5. **Token Refresh**: Client can refresh access token using refresh endpoint

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  refresh_token VARCHAR,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `FRONTEND_URL` | Frontend URL for CORS | `""` |
| `ACCESS_SECRET` | JWT access token secret | `""` |
| `REFRESH_SECRET` | JWT refresh token secret | `""` |
| `DB_URL` | PostgreSQL connection string | `""` |
| `NODE_ENV` | Environment mode | `development` |

### CORS Configuration
- Credentials enabled for cookie handling
- Origin restricted to `FRONTEND_URL` environment variable

### Cookie Settings
- **Access Token**: 1 hour expiry, HTTP-only, SameSite=Lax
- **Refresh Token**: 7 days expiry, HTTP-only, SameSite=Lax
- **Secure**: Enabled in production environment

## 🛡️ Security Features

- **Password Hashing**: bcryptjs with salt rounds of 12
- **JWT Tokens**: Separate access and refresh tokens
- **HTTP-Only Cookies**: Prevents XSS attacks
- **CORS Protection**: Configured for specific frontend origin
- **Input Validation**: Comprehensive Zod schemas
- **Error Handling**: Custom error classes with proper HTTP status codes

## 🧪 Code Quality

### ESLint Configuration
- TypeScript ESLint parser and plugin
- Prettier integration for consistent formatting
- Custom rules for code quality

### Prettier Configuration
- Consistent code formatting
- Integrated with ESLint

## 📁 Key Files

- **`src/index.ts`**: Application entry point with Express setup
- **`src/config/index.ts`**: Environment configuration management
- **`src/db/schema/users.ts`**: User table schema definition
- **`src/controllers/auth.controller.ts`**: Authentication business logic
- **`src/middlewares/auth.ts`**: JWT authentication middleware
- **`src/validators/auth/`**: Zod validation schemas for auth endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and ensure tests pass
4. Run linting and formatting: `pnpm lint:fix && pnpm format`
5. Commit your changes: `git commit -m 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

---

## 🚀 Quick Start Checklist

- [ ] Install dependencies with `pnpm install`
- [ ] Copy `.env.sample` to `.env` and configure variables
- [ ] Set up PostgreSQL database
- [ ] Generate and run migrations: `pnpm db:generate && pnpm db:migrate`
- [ ] Start development server: `pnpm dev`
- [ ] Test authentication endpoints with your preferred API client

**Server will be running at**: `http://localhost:3000`

**API Base URL**: `http://localhost:3000/api/v1`
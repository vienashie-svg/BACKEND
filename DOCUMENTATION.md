# Student Portal Backend Documentation

## 1. Architecture Overview

The backend follows a modular, MVC-like (Model-View-Controller) architecture using **Node.js** and **Express.js**. This structure separates concerns, making the codebase easier to maintain, test, and scale.

### Directory Structure
- **`config/`**: Contains external service configurations (e.g., Supabase client initialization).
- **`controllers/`**: Contains the core business logic for handling requests and returning responses.
- **`middleware/`**: Contains re-usable logic that intercepts requests (e.g., Authentication, Validation, Error Handling).
- **`routes/`**: Defines the API endpoints and maps them to their respective controllers and middlewares.
- **`utils/`**: Contains helper functions (e.g., JWT signing/verifying, standardized JSON responses).

---

## 2. Security Implementations

Production-ready security measures have been integrated to protect data and infrastructure:

- **Authentication (JWT)**: JSON Web Tokens are used for stateless authentication. Passwords are securely hashed using `bcryptjs` with a cost factor of 10.
- **HTTP Header Security (Helmet)**: Sets strict HTTP headers (like Content-Security-Policy and X-Frame-Options) to protect against common web vulnerabilities (XSS, Clickjacking).
- **Rate Limiting**: Uses `express-rate-limit` to restrict IPs to 100 requests per 15 minutes, mitigating DDoS and brute-force attacks.
- **Input Validation**: Custom validation middleware ensures payloads are formatted correctly (e.g., email regex verification) before reaching the controller.
- **Centralized Error Handling**: A global error handler catches all unhandled exceptions and prevents internal stack traces from leaking to the client.
- **Database Abstraction**: The backend acts as a secure intermediary layer. Clients never interact with Supabase directly, and the Service Role Key bypasses RLS securely strictly on the server.

---

## 3. Database Schema (Supabase PostgreSQL)

The backend interacts with the following relational tables:

1. **`users`**: Core authentication table.
   - `userid` (UUID, PK)
   - `email` (VARCHAR, Unique)
   - `password` (TEXT, Hashed)

2. **`user_info`**: Stores student profile data.
   - `student_no` (VARCHAR, PK)
   - `userid` (UUID, FK to users)
   - `name`, `contact_no`, `address`

3. **`grades`**: Academic records.
   - `grade_id` (BIGINT, PK)
   - `student_no` (VARCHAR, FK to user_info)
   - `prelim_grade`, `midterm_grade`, `final_grade` (DECIMAL)

4. **`feedback`**: User feedback system.
   - `id` (BIGINT, PK)
   - `title`, `description`, `source_name`, `url`
   - `published_at` (TIMESTAMPTZ)

---

## 4. API Reference

All API routes are prefixed with `/api`.

### Auth Module (`/api/auth`)
- **`POST /register`**: Registers a new user. Expects `name`, `email`, `password`, `student_no`. Checks for duplicate emails and student numbers.
- **`POST /login`**: Authenticates a user. Expects `email`, `password`. Returns a JWT token valid for 1 day.
- **`GET /me`**: (Protected) Returns the currently authenticated user's complete profile.

### Profile Module (`/api/profile`)
- **`GET /`**: (Protected) Retrieves the profile details (`student_no`, `name`, `email`, `contact_no`, `address`) for the authenticated user.

### Grades Module (`/api/grades`)
- **`GET /`**: (Protected) Retrieves the grades (`prelim_grade`, `midterm_grade`, `final_grade`) and calculates the `average` for the authenticated student.

### Feedback Module (`/api/feedback`)
- **`GET /`**: (Protected) Retrieves paginated feedback.
  - **Query Parameters**:
    - `page`: Page number (default: 1)
    - `limit`: Items per page (default: 10)
    - `search`: Keyword to filter by title or description.

---

## 5. Environment Variables

To run the backend locally, the following environment variables must be present in your `.env` file:

```env
PORT=5000
SUPABASE_URL=<Your Supabase Project URL>
SUPABASE_SERVICE_ROLE_KEY=<Your Supabase Service Role Key>
JWT_SECRET=<Your secure JWT secret key>
JWT_EXPIRES_IN=1d
```

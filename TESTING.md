# Next.js Full Stack Project Test Environment & Management Guide

This guide explains how to set up and manage a test environment for a Next.js full stack project, including best practices for environment variables, database isolation, and automated testing.

## 1. Environment Structure

- **.env**: Main development environment variables
- **.env.local**: Local overrides (not committed)
- **.env.test**: Test environment variables (used for automated tests)
- **.env.production**: Production environment variables

## 2. Test Database Setup
- Use a separate database for tests (e.g., `zenvixpay_test`).
- Example `.env.test`:
  ```env
  DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/zenvixpay_test"
  JWT_SECRET="test-secret-key"
  ```
- Never use your development or production database for tests.

## 3. Prisma & Database Management
- Use [Prisma](https://www.prisma.io/) for database schema and migrations.
- Run migrations for the test database:
  ```sh
  NODE_ENV=test npx prisma migrate deploy
  ```
- Generate the Prisma client for tests:
  ```sh
  NODE_ENV=test npx prisma generate
  ```

## 4. Running Tests
- Use a test runner like [Jest](https://jestjs.io/) or [Vitest](https://vitest.dev/).
- Configure your test runner to load `.env.test` before running tests.
- Example with Vitest in `package.json`:
  ```json
  "scripts": {
    "test": "vitest --env .env.test"
  }
  ```
- Clean up test data before/after each test to ensure isolation.

## 5. Best Practices
- **Never** run tests against production data.
- Use environment variables to switch between dev, test, and prod configs.
- Automate test DB reset (e.g., with `prisma migrate reset --force`).
- Store secrets (like JWT keys) securely and separately for each environment.
- Use CI/CD to run tests automatically on pull requests.

## 6. Example Directory Structure
```
.env
.env.local
.env.test
prisma/
  schema.prisma
  migrations/
lib/
  db.ts
  auth.ts
app/
  api/
  dashboard/
  ...
```

## 7. Useful Commands
- Run tests: `pnpm test`
- Migrate test DB: `NODE_ENV=test npx prisma migrate deploy`
- Generate client: `NODE_ENV=test npx prisma generate`

---

**Summary:**
- Use `.env.test` for test config
- Isolate test DB
- Automate setup/teardown
- Never mix test and prod data
- Use scripts and CI for reliability

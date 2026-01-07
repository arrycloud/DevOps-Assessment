# DevOps Engineer Assessment - Node.js Application

This project demonstrates a complete DevSecOps workflow for a Node.js application, including containerization, security scanning, and CI/CD automation.

## Project Structure

- `server.js`: Express.js server with login and data endpoints.
- `public/index.html`: Frontend login page with roles, features, and plans.
- `Dockerfile`: Production-ready Docker configuration.
- `eslint.config.js`: Security-focused ESLint configuration.
- `cypress/`: End-to-end tests for the application.
- `.github/workflows/main.yml`: GitHub Actions CI/CD pipeline.

## Features

### 1. Containerization
The application is containerized using a production-ready `Dockerfile`:
- Base image: `node:18-alpine` for minimal footprint and security.
- Runs as a non-root user (`node`).
- Exposes port `3000`.
- Optimized layer caching for faster builds.

### 2. Security Scanning
Multiple layers of security are integrated:
- **Dependency Audit**: `npm audit` checks for known vulnerabilities in dependencies.
- **Static Code Analysis**: `eslint-plugin-security` detects security anti-patterns.
- **JavaScript Vulnerability Detection**: `retire.js` scans for vulnerable libraries.

### 3. CI/CD Pipeline
The GitHub Actions pipeline (`.github/workflows/main.yml`) automates:
- Building the Docker image.
- Running the container.
- Executing security scans.
- Running Cypress tests against the live container.
- Uploading security reports and test artifacts.

## How to Run Locally

### Prerequisites
- Node.js (v18+)
- Docker (optional, for container testing)

### Installation
```bash
npm install
```

### Start the Application
```bash
npm start
```
The app will be available at `http://localhost:3000`.

### Run Tests
```bash
npm test
```

### Run Security Scans
```bash
npm run security:audit
npm run lint:security
npm run security:retire
```

## Security Reports
The following reports are generated in JSON format:
- `npm-audit-report.json`
- `eslint-security-report.json`
- `retire-report.json`

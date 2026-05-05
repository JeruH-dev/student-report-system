# Student Report System - Backend

This is the backend for the Student Report System web application. The application allows teachers to input students' scores for multiple subjects, store them in a database, and automatically generate end-of-term report sheets in PDF format.

## Features

- **Teacher Authentication**: Secure login and registration for teachers.
- **Student Record Management**: Add, edit, delete, and retrieve student records.
- **Score Entry**: Input scores for multiple subjects and automatically calculate totals and averages.
- **Report Generation**: Generate PDF report sheets for students at the end of the term.
- **Mobile-Friendly Design**: The application is designed to be responsive and accessible on mobile devices.

## Technologies Used

- **Node.js**: JavaScript runtime for building the backend server.
- **Express**: Web framework for building APIs.
- **Prisma**: ORM for database management.
- **TypeScript**: Superset of JavaScript for type safety.
- **JWT**: JSON Web Tokens for secure authentication.

## Project Structure

- `src/index.ts`: Entry point of the backend application.
- `src/auth`: Contains authentication logic (controller, routes, service).
- `src/students`: Manages student records (controller, routes, service, model).
- `src/scores`: Manages student scores (controller, routes, service, model).
- `src/reports`: Handles report generation (controller, service, template).
- `src/db`: Database schema definition using Prisma.

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend directory:
   ```
   cd student-report-system/backend
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Set up the database and run migrations using Prisma.

## Running the Application

To start the backend server, run:
```
npm start
```

## API Documentation

Refer to the API documentation for details on available endpoints and usage.

## License

This project is licensed under the MIT License.
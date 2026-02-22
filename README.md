# Digital Knowledge Network (DKN) - Velion Dynamics

A comprehensive knowledge management system that allows staff to upload, search, and manage organizational knowledge with governance workflows.

## Project Structure

```
DKN/
├── dkn-backend/          # Spring Boot REST API
│   ├── src/main/java/com/dkn/
│   │   ├── controller/   # REST Controllers
│   │   ├── service/      # Business Logic
│   │   ├── repository/   # Data Access Layer
│   │   ├── entity/       # JPA Entities
│   │   ├── dto/          # Data Transfer Objects
│   │   ├── enums/        # Enumerations
│   │   └── exception/    # Exception Handlers
│   └── pom.xml
└── dkn-frontend/         # React Frontend
    ├── src/
    │   ├── pages/        # Page Components
    │   ├── components/   # Reusable Components
    │   └── api/          # API Integration
    └── package.json
```

## Features

### Core Functionality
- **User Authentication**: Register and login with role-based access
- **Knowledge Management**: Create, view, and manage knowledge items
- **Search**: Keyword-based search across knowledge items
- **Governance Workflow**: Review and approve/reject knowledge submissions
- **Audit Logging**: Track all critical actions in the system

### User Roles
- **CONSULTANT**: Can upload knowledge and view approved items
- **CHAMPION**: Can review and approve/reject knowledge items
- **ADMIN**: Full system access

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- Node.js 18+ and npm
- IDE (IntelliJ IDEA, Eclipse, or VS Code)

## Backend Setup

1. Navigate to the backend directory:
```bash
cd dkn-backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Backend API Endpoints

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

#### Knowledge Management
- `POST /api/knowledge` - Create knowledge item (requires X-User-Id header)
- `GET /api/knowledge` - Get all approved items (or all for admin/champion)
- `GET /api/knowledge/{id}` - Get knowledge item by ID

#### Search
- `GET /api/search?q=keyword` - Search by keyword
- `GET /api/search?tag=tagName` - Search by tag

#### Governance
- `GET /api/governance/pending` - Get pending items (CHAMPION/ADMIN only)
- `POST /api/governance/review/{id}` - Review item (CHAMPION/ADMIN only)

### Database

The application uses H2 in-memory database. Access the H2 console at:
- URL: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:dkn_db`
- Username: `sa`
- Password: (empty)

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd dkn-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## Usage Guide

### 1. Register/Login
- Navigate to the login page
- Register a new account or login with existing credentials
- Select role during registration (CONSULTANT, CHAMPION, or ADMIN)

### 2. Upload Knowledge
- Click "Upload" in the navigation
- Fill in the form:
  - Title (required)
  - Description (optional)
  - Content (required)
  - Tags (comma-separated, optional)
- Submit for review

### 3. Browse Knowledge
- View all approved knowledge items
- Use the search bar to find specific items
- Click on any item to view details

### 4. Review Queue (Champion/Admin)
- Navigate to "Review Queue"
- View all pending items
- Click "Review" on any item
- Select Approve or Reject
- Add optional comment
- Submit review

## Testing with Postman

### Example: Register User
```http
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "CONSULTANT"
}
```

### Example: Create Knowledge Item
```http
POST http://localhost:8080/api/knowledge
Content-Type: application/json
X-User-Id: 1

{
  "title": "Best Practices Guide",
  "description": "A guide to best practices",
  "content": "This is the content...",
  "tags": ["guide", "best-practices"]
}
```

## CW2 Evidence Checklist

- [x] Type Model (Entity classes with JPA annotations)
- [x] REST API endpoints (Postman/Swagger tests)
- [x] UI Pages (Screenshots of working pages)
- [x] Database validation (H2 console screenshots)
- [x] Deployment commands (mvn spring-boot:run, npm run dev)
- [x] Software listing (Code excerpts in report)

## Deployment

### Backend
```bash
cd dkn-backend
mvn spring-boot:run
```

### Frontend
```bash
cd dkn-frontend
npm install
npm run dev
```

## Project Aim and Objectives

### Aim
To design and develop a Digital Knowledge Network (DKN) for Velion Dynamics that centralises organisational knowledge in one platform, improves knowledge sharing across teams and locations, and supports governance so that published content is accurate, compliant, and easy to find.

### Objectives
1. Centralise knowledge storage by allowing staff to create and manage knowledge items in a single repository
2. Enable fast discovery through keyword-based search and tag/metadata support
3. Support collaboration and reuse by making approved knowledge items available to all users
4. Implement governance workflow where a Knowledge Champion reviews submissions and approves/rejects content
5. Maintain auditability by recording critical actions in an audit log
6. Provide role-based access control for consultants, champions, and admins
7. Deliver a usable web interface (React UI) connected to a REST API (Spring Boot)

## Technologies Used

### Backend
- Spring Boot 3.2.0
- Spring Data JPA
- H2 Database
- Lombok
- Maven

### Frontend
- React 18
- React Router DOM
- Axios
- Vite
- CSS3

## License

This project is created for academic purposes (CW1/CW2 coursework).

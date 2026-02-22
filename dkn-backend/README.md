# DKN Backend - Spring Boot REST API

## Quick Start

```bash
mvn spring-boot:run
```

Server runs on: `http://localhost:8080`

## API Documentation

### Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "CONSULTANT"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Knowledge Endpoints

#### Create Knowledge Item
```http
POST /api/knowledge
Content-Type: application/json
X-User-Id: 1

{
  "title": "Title",
  "description": "Description",
  "content": "Content here",
  "tags": ["tag1", "tag2"]
}
```

#### Get All Knowledge Items
```http
GET /api/knowledge
X-User-Role: CONSULTANT (optional, for filtering)
```

#### Get Knowledge Item by ID
```http
GET /api/knowledge/{id}
```

### Search Endpoints

#### Search by Keyword
```http
GET /api/search?q=keyword
```

#### Search by Tag
```http
GET /api/search?tag=tagName
```

### Governance Endpoints

#### Get Pending Items
```http
GET /api/governance/pending
X-User-Role: CHAMPION (required)
```

#### Review Item
```http
POST /api/governance/review/{id}
Content-Type: application/json
X-User-Id: 1
X-User-Role: CHAMPION

{
  "decision": "APPROVED",
  "comment": "Looks good!"
}
```

## Database

H2 Console: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:dkn_db`
- Username: `sa`
- Password: (empty)

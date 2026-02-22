# DKN Frontend - React Application

## Quick Start

```bash
npm install
npm run dev
```

Application runs on: `http://localhost:5173`

## Pages

- **Login/Register** (`/login`) - User authentication
- **Browse** (`/browse`) - View and search knowledge items
- **Upload** (`/upload`) - Submit new knowledge items
- **Details** (`/details/:id`) - View knowledge item details
- **Review Queue** (`/review`) - Review pending items (Champion/Admin only)

## Features

- Responsive design
- Role-based navigation
- Search functionality
- Tag support
- Status indicators
- Protected routes

## API Integration

All API calls are handled through:
- `src/api/api.js` - Axios configuration
- `src/api/auth.js` - Authentication endpoints
- `src/api/knowledge.js` - Knowledge management endpoints

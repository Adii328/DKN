// Sample knowledge items for demo purposes
export const sampleKnowledgeItems = [
  {
    id: 1,
    title: "Understanding Microservices Architecture",
    description: "A comprehensive guide to designing and implementing microservices-based systems with best practices and architectural patterns.",
    content: "Microservices architecture is an approach to developing a single application as a suite of small services, each running in its own process and communicating with lightweight mechanisms...",
    author: {
      id: 1,
      name: "Sarah Chen",
      role: "CONSULTANT"
    },
    tags: [
      { id: 1, name: "Architecture" },
      { id: 2, name: "Microservices" },
      { id: 3, name: "Design Patterns" }
    ],
    status: "APPROVED",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-20T14:22:00Z",
    reviews: 12,
    rating: 4.8
  },
  {
    id: 2,
    title: "React Performance Optimization Techniques",
    description: "Explore practical methods to optimize React applications including code splitting, lazy loading, and memoization strategies.",
    content: "React is a powerful library but performance issues can arise as applications grow. This article covers essential optimization techniques...",
    author: {
      id: 2,
      name: "James Wilson",
      role: "CONSULTANT"
    },
    tags: [
      { id: 4, name: "React" },
      { id: 5, name: "Performance" },
      { id: 6, name: "JavaScript" }
    ],
    status: "APPROVED",
    createdAt: "2024-01-18T09:15:00Z",
    updatedAt: "2024-01-22T11:45:00Z",
    reviews: 8,
    rating: 4.6
  },
  {
    id: 3,
    title: "Spring Boot Security Best Practices",
    description: "A deep dive into implementing secure Spring Boot applications with JWT authentication, OAuth2, and role-based access control.",
    content: "Security is paramount in modern applications. This guide provides practical implementation strategies for Spring Boot security...",
    author: {
      id: 3,
      name: "Maria Garcia",
      role: "CONSULTANT"
    },
    tags: [
      { id: 7, name: "Spring Boot" },
      { id: 8, name: "Security" },
      { id: 9, name: "Java" }
    ],
    status: "PENDING_REVIEW",
    createdAt: "2024-01-25T16:20:00Z",
    updatedAt: "2024-01-26T08:30:00Z",
    reviews: 0,
    rating: 0
  },
  {
    id: 4,
    title: "Cloud Infrastructure with Kubernetes",
    description: "Master Kubernetes deployment, orchestration, and management for scalable cloud-native applications.",
    content: "Kubernetes has become the de facto standard for container orchestration. Learn how to deploy and manage containerized applications...",
    author: {
      id: 4,
      name: "David Kumar",
      role: "CHAMPION"
    },
    tags: [
      { id: 10, name: "Kubernetes" },
      { id: 11, name: "Cloud" },
      { id: 12, name: "DevOps" }
    ],
    status: "APPROVED",
    createdAt: "2024-01-10T13:45:00Z",
    updatedAt: "2024-01-24T15:00:00Z",
    reviews: 15,
    rating: 4.9
  },
  {
    id: 5,
    title: "Database Design Principles",
    description: "Essential principles for designing efficient and scalable databases including normalization, indexing, and query optimization.",
    content: "Good database design is crucial for application performance. This comprehensive guide covers relational and NoSQL design patterns...",
    author: {
      id: 5,
      name: "Elena Rozova",
      role: "CONSULTANT"
    },
    tags: [
      { id: 13, name: "Database" },
      { id: 14, name: "SQL" },
      { id: 15, name: "Design" }
    ],
    status: "APPROVED",
    createdAt: "2024-01-12T11:20:00Z",
    updatedAt: "2024-01-23T09:10:00Z",
    reviews: 10,
    rating: 4.7
  },
  {
    id: 6,
    title: "Testing Strategies for Enterprise Applications",
    description: "Comprehensive testing approaches including unit testing, integration testing, and end-to-end testing for robust applications.",
    content: "Quality assurance is critical in enterprise applications. Learn various testing methodologies and best practices...",
    author: {
      id: 6,
      name: "Robert Thompson",
      role: "CHAMPION"
    },
    tags: [
      { id: 16, name: "Testing" },
      { id: 17, name: "QA" },
      { id: 18, name: "Enterprise" }
    ],
    status: "APPROVED",
    createdAt: "2024-01-08T14:30:00Z",
    updatedAt: "2024-01-21T10:15:00Z",
    reviews: 11,
    rating: 4.5
  },
  {
    id: 7,
    title: "Machine Learning Model Deployment",
    description: "Practical guide to deploying ML models to production with monitoring, versioning, and continuous improvement strategies.",
    content: "Deploying ML models in production requires more than just training. Understand the full lifecycle from development to monitoring...",
    author: {
      id: 7,
      name: "Priya Sharma",
      role: "CONSULTANT"
    },
    tags: [
      { id: 19, name: "Machine Learning" },
      { id: 20, name: "AI" },
      { id: 21, name: "DevOps" }
    ],
    status: "PENDING_REVIEW",
    createdAt: "2024-01-26T10:00:00Z",
    updatedAt: "2024-01-27T09:30:00Z",
    reviews: 0,
    rating: 0
  },
  {
    id: 8,
    title: "REST API Design Conventions",
    description: "Learn REST principles and design conventions for building intuitive and maintainable APIs.",
    content: "Designing good APIs is an art and science. This guide covers REST conventions, versioning, and error handling...",
    author: {
      id: 8,
      name: "Alex Turner",
      role: "CONSULTANT"
    },
    tags: [
      { id: 22, name: "API" },
      { id: 23, name: "REST" },
      { id: 24, name: "Backend" }
    ],
    status: "APPROVED",
    createdAt: "2024-01-14T15:45:00Z",
    updatedAt: "2024-01-25T12:20:00Z",
    reviews: 13,
    rating: 4.8
  }
];

export const sampleUsers = [
  {
    id: 1,
    name: "Sarah Chen",
    email: "sarah.chen@company.com",
    role: "CONSULTANT",
    itemsCreated: 1,
    reviewsSubmitted: 0
  },
  {
    id: 2,
    name: "James Wilson",
    email: "james.wilson@company.com",
    role: "CONSULTANT",
    itemsCreated: 1,
    reviewsSubmitted: 0
  },
  {
    id: 3,
    name: "Maria Garcia",
    email: "maria.garcia@company.com",
    role: "CONSULTANT",
    itemsCreated: 1,
    reviewsSubmitted: 0
  },
  {
    id: 4,
    name: "David Kumar",
    email: "david.kumar@company.com",
    role: "CHAMPION",
    itemsCreated: 1,
    reviewsSubmitted: 8
  },
  {
    id: 5,
    name: "Elena Rozova",
    email: "elena.rozova@company.com",
    role: "CONSULTANT",
    itemsCreated: 1,
    reviewsSubmitted: 0
  },
  {
    id: 6,
    name: "Robert Thompson",
    email: "robert.thompson@company.com",
    role: "CHAMPION",
    itemsCreated: 1,
    reviewsSubmitted: 12
  },
  {
    id: 7,
    name: "Priya Sharma",
    email: "priya.sharma@company.com",
    role: "CONSULTANT",
    itemsCreated: 1,
    reviewsSubmitted: 0
  },
  {
    id: 8,
    name: "Alex Turner",
    email: "alex.turner@company.com",
    role: "CONSULTANT",
    itemsCreated: 1,
    reviewsSubmitted: 0
  },
  {
    id: 9,
    name: "Admin User",
    email: "admin@company.com",
    role: "ADMIN",
    itemsCreated: 0,
    reviewsSubmitted: 5
  }
];

export const sampleTags = [
  { id: 1, name: "Architecture" },
  { id: 2, name: "Microservices" },
  { id: 3, name: "Design Patterns" },
  { id: 4, name: "React" },
  { id: 5, name: "Performance" },
  { id: 6, name: "JavaScript" },
  { id: 7, name: "Spring Boot" },
  { id: 8, name: "Security" },
  { id: 9, name: "Java" },
  { id: 10, name: "Kubernetes" },
  { id: 11, name: "Cloud" },
  { id: 12, name: "DevOps" },
  { id: 13, name: "Database" },
  { id: 14, name: "SQL" },
  { id: 15, name: "Design" },
  { id: 16, name: "Testing" },
  { id: 17, name: "QA" },
  { id: 18, name: "Enterprise" },
  { id: 19, name: "Machine Learning" },
  { id: 20, name: "AI" },
  { id: 21, name: "DevOps" },
  { id: 22, name: "API" },
  { id: 23, name: "REST" },
  { id: 24, name: "Backend" }
];

// Admin Dashboard Data
export const sampleAdminDashboard = {
  totalItems: 8,
  totalUsers: 9,
  approvedItems: 6,
  pendingItems: 2,
  rejectedItems: 0,
  totalReviews: 69,
  consultants: 6,
  champions: 2,
  admins: 1,
  users: sampleUsers
};

// Audit Log Data
export const sampleAuditLogs = [
  {
    id: 1,
    action: "CREATE",
    userName: "Priya Sharma",
    itemTitle: "Machine Learning Model Deployment",
    timestamp: "2024-01-26T10:00:00Z"
  },
  {
    id: 2,
    action: "REVIEW",
    userName: "David Kumar",
    itemTitle: "Spring Boot Security Best Practices",
    timestamp: "2024-01-26T09:15:00Z"
  },
  {
    id: 3,
    action: "APPROVE",
    userName: "Admin User",
    itemTitle: "Cloud Infrastructure with Kubernetes",
    timestamp: "2024-01-24T15:00:00Z"
  },
  {
    id: 4,
    action: "CREATE",
    userName: "Maria Garcia",
    itemTitle: "Spring Boot Security Best Practices",
    timestamp: "2024-01-25T16:20:00Z"
  },
  {
    id: 5,
    action: "REVIEW",
    userName: "Robert Thompson",
    itemTitle: "Testing Strategies for Enterprise Applications",
    timestamp: "2024-01-21T10:15:00Z"
  },
  {
    id: 6,
    action: "APPROVE",
    userName: "Admin User",
    itemTitle: "REST API Design Conventions",
    timestamp: "2024-01-25T12:20:00Z"
  },
  {
    id: 7,
    action: "EDIT",
    userName: "James Wilson",
    itemTitle: "React Performance Optimization Techniques",
    timestamp: "2024-01-22T11:45:00Z"
  },
  {
    id: 8,
    action: "LOGIN",
    userName: "Sarah Chen",
    itemTitle: "System Access",
    timestamp: "2024-01-27T08:00:00Z"
  },
  {
    id: 9,
    action: "CREATE",
    userName: "Elena Rozova",
    itemTitle: "Database Design Principles",
    timestamp: "2024-01-12T11:20:00Z"
  },
  {
    id: 10,
    action: "REVIEW",
    userName: "David Kumar",
    itemTitle: "REST API Design Conventions",
    timestamp: "2024-01-25T14:00:00Z"
  }
];

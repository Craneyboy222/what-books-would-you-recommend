# API Reference

## Authentication
### POST /api/auth/register
- **Description**: Registers a new user.
- **Request Body**:
  - `username`: string (required)
  - `email`: string (required)
  - `password`: string (required)
- **Responses**:
  - `201 Created`: User registered successfully.
  - `400 Bad Request`: Validation error.

### POST /api/auth/login
- **Description**: Authenticates a user.
- **Request Body**:
  - `email`: string (required)
  - `password`: string (required)
- **Responses**:
  - `200 OK`: Returns a JWT token.
  - `401 Unauthorized`: Authentication failed.

## Questions
### GET /api/questions
- **Description**: Retrieves a list of questions.
- **Responses**:
  - `200 OK`: Returns an array of questions.

### POST /api/questions
- **Description**: Submits a new question.
- **Request Body**:
  - `content`: string (required)
- **Responses**:
  - `201 Created`: Question submitted successfully.
  - `400 Bad Request`: Validation error.

### GET /api/questions/{id}
- **Description**: Retrieves a specific question and its answers.
- **Parameters**:
  - `id`: integer (required)
- **Responses**:
  - `200 OK`: Returns question details with answers.
  - `404 Not Found`: Question not found.

## Error Handling
All errors include a `message` field describing the issue and an appropriate HTTP status code.

For more detailed information, refer to our [OpenAPI specification](./openapi.yaml).

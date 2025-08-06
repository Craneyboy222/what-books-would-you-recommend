# API Endpoints Documentation

## Authentication

### Register a New User
`POST /api/auth/register`

Registers a new user in the system.

**Request Body:**
- `username` (string): Required. The username of the new user.
- `email` (string): Required. The email address of the new user.
- `password` (string): Required. The password for the new user.

**Responses:**
- `201 Created`: User successfully registered.
- `400 Bad Request`: Invalid input data.

### Login
`POST /api/auth/login`

Authenticates a user and returns a JWT token.

**Request Body:**
- `email` (string): Required. The email address of the user.
- `password` (string): Required. The password for the user.

**Responses:**
- `200 OK`: Authentication successful.
- `401 Unauthorized`: Invalid credentials.

## Questions

### Get All Questions
`GET /api/questions`

Retrieves a list of all questions.

**Responses:**
- `200 OK`: A list of questions.

### Submit a New Question
`POST /api/questions`

Submits a new question.

**Request Body:**
- `user_id` (integer): Required. The ID of the user submitting the question.
- `content` (string): Required. The content of the question.

**Responses:**
- `201 Created`: Question successfully created.
- `400 Bad Request`: Invalid input data.

### Get a Specific Question
`GET /api/questions/{id}`

Retrieves a specific question and its answers.

**Path Parameter:**
- `id` (integer): Required. The ID of the question.

**Responses:**
- `200 OK`: The question and its answers.
- `404 Not Found`: Question not found.

## Answers

### Submit a New Answer
`POST /api/answers`

Submits a new answer to a question.

**Request Body:**
- `question_id` (integer): Required. The ID of the question being answered.
- `user_id` (integer): Required. The ID of the user submitting the answer.
- `content` (string): Required. The content of the answer.

**Responses:**
- `201 Created`: Answer successfully created.
- `400 Bad Request`: Invalid input data.

### Vote on an Answer
`POST /api/answers/{id}/vote`

Casts a vote on a specific answer.

**Path Parameter:**
- `id` (integer): Required. The ID of the answer.

**Responses:**
- `200 OK`: Vote successfully recorded.
- `404 Not Found`: Answer not found.

## Book Recommendations

### Get Book Recommendations
`GET /api/recommendations`

Retrieves personalized book recommendations for the authenticated user.

**Responses:**
- `200 OK`: A list of book recommendations.

## Comments

### Submit a New Comment
`POST /api/comments`

Submits a new comment on an answer.

**Request Body:**
- `answer_id` (integer): Required. The ID of the answer being commented on.
- `user_id` (integer): Required. The ID of the user submitting the comment.
- `content` (string): Required. The content of the comment.

**Responses:**
- `201 Created`: Comment successfully created.
- `400 Bad Request`: Invalid input data.

## Users

### Get User Profile
`GET /api/users/{id}`

Retrieves profile information for a specific user.

**Path Parameter:**
- `id` (integer): Required. The ID of the user.

**Responses:**
- `200 OK`: User profile information.
- `404 Not Found`: User not found.

## Security & Error Handling

All endpoints requiring authentication must include the `Authorization` header with a valid JWT token.

### Common Error Responses
- `400 Bad Request`: The request could not be understood or was missing required parameters.
- `401 Unauthorized`: Authentication failed or user does not have permissions for the requested operation.
- `404 Not Found`: The requested resource could not be found.
- `500 Internal Server Error`: An error occurred on the server.

## Logging
All API interactions are logged for auditing and debugging purposes. Unauthorized access attempts are also logged and monitored to ensure system security.
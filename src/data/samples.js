export const sampleLog = `POST /api/links 401 Unauthorized
Error: JsonWebTokenError: jwt malformed

MongoServerError: E11000 duplicate key error collection: users.email
User already exists

TypeError: Cannot read properties of undefined (reading 'email')
    at createUser (/controllers/userController.js:18)

Server running on port 5001`;

export const sampleApi = `{
  "success": true,
  "res": [
    {
      "x1": "69e467932b100586c5a6f45a",
      "x2": "AI Notes",
      "x3": "note taking app",
      "x4": "2026-05-01T10:22:00Z"
    }
  ],
  "error": "",
  "code": 200
}`;
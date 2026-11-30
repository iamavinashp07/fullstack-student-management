# Student Management REST API

Built with Node.js, Express.js and MySQL.

## Setup
1. Install Node.js and MySQL.
2. Run `database/schema.sql` in MySQL to create the database and table.
3. Copy `.env.example` to `.env` and enter your MySQL password.
4. `npm install`
5. `npm start`

## Endpoints
| Method | URL | Purpose |
|--------|-----|---------|
| GET | /api/health | Check database connection |
| POST | /api/students | Register a student |
| GET | /api/students | Get all students (`?search=text` optional) |
| GET | /api/students/:id | Get one student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Example request body
```json
{
  "name": "Rahul Sharma",
  "roll_no": "CS101",
  "email": "rahul@example.com",
  "phone": "9876543210",
  "course": "B.Tech CSE"
}
```

Import `postman_collection.json` into Postman to test every endpoint.

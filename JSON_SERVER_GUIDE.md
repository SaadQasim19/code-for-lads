# JSON Server Setup Guide

## 📦 Installation Complete!

JSON Server has been installed in your project. This allows you to create a local REST API using a JSON file.

## 🚀 How to Run

### Step 1: Start JSON Server
Open a **NEW Terminal** and run:

```bash
npm run json-server
```

You should see:
```
⚡ JSON Server is running
✓ Loaded database from db.json
...
  Resources
  http://localhost:3000/posts
  http://localhost:3000/users
  http://localhost:3000/comments
```

### Step 2: Keep JSON Server Running
- Keep this terminal open while using the app
- Do NOT close this terminal

### Step 3: Start Your React Native App
In a **DIFFERENT Terminal**, run your app normally:

```bash
npm start
```

## 📝 Database File (db.json)

Your database is stored in `db.json` with these resources:

```json
{
  "posts": [
    {
      "id": 1,
      "title": "My First Post",
      "body": "This is the body of my first post",
      "author": "John"
    },
    ...
  ],
  "users": [
    {
      "id": 1,
      "name": "Ali Khan",
      "email": "ali@example.com",
      "phone": "03001234567"
    },
    ...
  ],
  "comments": [
    {
      "id": 1,
      "postId": 1,
      "body": "Great post!",
      "author": "User1"
    },
    ...
  ]
}
```

## 🔗 API Endpoints

### GET Requests
- `GET http://localhost:3000/posts` - Get all posts
- `GET http://localhost:3000/posts/1` - Get post by ID
- `GET http://localhost:3000/users` - Get all users
- `GET http://localhost:3000/comments` - Get all comments

### POST Requests (Create)
- `POST http://localhost:3000/posts` - Create new post
- `POST http://localhost:3000/users` - Create new user
- `POST http://localhost:3000/comments` - Create new comment

### PUT Requests (Update)
- `PUT http://localhost:3000/posts/1` - Update post by ID
- `PUT http://localhost:3000/users/1` - Update user by ID

### DELETE Requests
- `DELETE http://localhost:3000/posts/1` - Delete post by ID
- `DELETE http://localhost:3000/users/1` - Delete user by ID

## 🧪 Testing in the App

1. Go to the **"Local DB"** tab in your app
2. Choose GET, POST, PUT, or DELETE
3. Fill in the required fields
4. Click the button to make the request
5. See the response below

## 📊 Features

### GET Operations
- Fetch all posts/users/comments
- Get specific item by ID
- All data displayed in real-time

### POST Operations
- Create new posts with title, body, and author
- Create new users with name, email, and phone
- New entries added to db.json automatically

### PUT Operations
- Update existing posts
- All changes persist in db.json

### DELETE Operations
- Delete users from database
- Real-time list updates
- Changes persist in db.json

## ⚠️ Important Notes

1. **Two Terminals Required**
   - Terminal 1: Run `npm run json-server`
   - Terminal 2: Run `npm start`
   - Both must be running

2. **Localhost Connection**
   - Make sure your device/emulator can access `localhost:3000`
   - For Android emulator, might need special configuration

3. **Data Persistence**
   - All changes are saved to `db.json`
   - Database persists between sessions

4. **Port 3000**
   - JSON Server runs on port 3000
   - Make sure port 3000 is not in use

## 🔧 Troubleshooting

### "Cannot connect to localhost:3000"
- Make sure `npm run json-server` is running
- Check if port 3000 is available
- For Android emulator, use `http://10.0.2.2:3000`

### "EADDRINUSE: address already in use"
- Kill the process using port 3000
- Or use different port: `json-server --watch db.json --port 3001`

### Changes not appearing
- Check console for errors
- Verify JSON Server is still running
- Refresh/reload the app

## 📚 Example Operations

### Create a Post
```
Title: "Learning API"
Author: "Ahmed"
Body: "This is fun!"
```
Click: ✅ Create Post

### Create a User
```
Name: "Sara Khan"
Email: "sara@example.com"
Phone: "03119876543"
```
Click: ✅ Create User

### Update a Post
```
ID: 1
New Title: "Updated Post"
New Author: "Modified"
New Body: "Updated content"
```
Click: 🔄 Update Post

### Delete a User
```
ID: 1
```
Click: Load Users → Click Delete on user → Confirm

## 🎉 Enjoy!

You now have a full-featured REST API for learning and testing!

# API Lab - JSONPlaceholder API Integration Guide

## 📋 Overview
This project demonstrates complete CRUD operations (GET, POST, PUT, DELETE) using the **JSONPlaceholder API** - a free fake API for testing and prototyping.

## 📁 Project Structure

```
APILAB/
├── services/
│   └── apiService.ts          # All API function definitions
├── components/
│   └── APIDemo.tsx            # UI Component for API testing
└── app/(tabs)/
    └── api.tsx               # API Screen Route
```

## 🚀 Features Implemented

### 1. **GET Operations** - Retrieve Data

#### Get All Posts
```typescript
const result = await getAllPosts();
// Returns all posts from JSONPlaceholder (100 posts by default)
```

#### Get Post by ID
```typescript
const result = await getPostById(1);
// Returns a specific post by its ID
```

#### Get All Users
```typescript
const result = await getAllUsers();
// Returns all users from JSONPlaceholder (10 users by default)
```

---

### 2. **POST Operations** - Create Data

#### Create a New Post
```typescript
const result = await createPost(
  'My Title',           // title
  'My Body Content',    // body
  1                     // userId
);
// Returns: Created post with simulated ID
```

#### Create a New User
```typescript
const result = await createUser(
  'John Doe',           // name
  'john@example.com',   // email
  '123-456-7890'        // phone
);
// Returns: Created user with simulated ID
```

#### Create a New Comment
```typescript
const result = await createComment(
  1,                    // postId
  'John Doe',           // name
  'john@example.com',   // email
  'Great post!'         // body
);
// Returns: Created comment with simulated ID
```

---

### 3. **PUT Operations** - Update Data

#### Update a Post
```typescript
const result = await updatePost(
  1,                    // postId
  'Updated Title',      // new title
  'Updated Body'        // new body
);
// Returns: Updated post data
```

#### Update a User
```typescript
const result = await updateUser(
  1,                    // userId
  'Jane Doe',           // new name
  'jane@example.com'    // new email
);
// Returns: Updated user data
```

---

### 4. **DELETE Operations** - Remove Data

#### Delete a Post
```typescript
const result = await deletePost(1);
// Returns: Empty object (success) or confirmation
// Note: JSONPlaceholder simulates deletion - no actual deletion on server
```

#### Delete a User
```typescript
const result = await deleteUser(1);
// Returns: Empty object (success) or confirmation
```

#### Delete a Comment
```typescript
const result = await deleteComment(1);
// Returns: Empty object (success) or confirmation
```

---

## 🔗 API Base URL
```
https://jsonplaceholder.typicode.com
```

### Available Resources:
- `/posts` - 100 posts
- `/comments` - 500 comments  
- `/albums` - 100 albums
- `/photos` - 5000 photos
- `/todos` - 200 todos
- `/users` - 10 users

---

## 💻 How to Use the UI

### Navigation
1. The app has a bottom tab bar with 3 tabs: **Home**, **Explore**, and **API**
2. Click on the **API** tab to access the JSONPlaceholder API tester

### Tab-Based Operations

#### **GET Tab**
- View all posts from the API
- Search for a specific post by ID
- View all users

#### **POST Tab**
- Create a new post (with title and body)
- Create a new user (with name and email)
- All requests are simulated on the server

#### **PUT Tab**
- Update an existing post
- Enter the post ID and new values
- Updated data will be sent to the server

#### **DELETE Tab**
- Delete a post by ID
- Confirmation dialog appears before deletion
- JSONPlaceholder simulates the deletion

---

## 📊 Response Handling

All API functions return a consistent response object:

```typescript
{
  success: boolean,
  data?: any,           // The returned data
  error?: string,       // Error message if failed
  message?: string      // Additional message
}
```

### Success Response Example:
```json
{
  "success": true,
  "data": {
    "userId": 1,
    "id": 1,
    "title": "sunt aut facere repellat provident",
    "body": "quia et suscipit..."
  }
}
```

### Error Response Example:
```json
{
  "success": false,
  "error": "Network error or invalid request"
}
```

---

## 🔍 Testing Tips

### Test GET Requests
1. Navigate to API tab
2. Click "Get All Posts" to see all available posts
3. Enter a specific ID (1-100) and click "Get Post by ID"
4. Click "Get All Users" to see all 10 sample users

### Test POST Requests
1. Enter title and body values
2. Click "Create New Post" button
3. Check the response - the server returns a simulated ID (usually 101)
4. Repeat with "Create New User" using name and email fields

### Test PUT Requests
1. Enter the ID of the post to update (1-100)
2. Modify the title and/or body
3. Click "Update Post"
4. The response shows the updated post

### Test DELETE Requests
1. Enter the ID of the post to delete (1-100)
2. Click "Delete Post"
3. Confirm the deletion in the alert dialog
4. Response shows successful deletion (empty object)

---

## 📝 Code Examples

### Using the API Service in Your Components

```typescript
import { getAllPosts, createPost } from '@/services/apiService';

export default function MyComponent() {
  const [posts, setPosts] = useState([]);

  const loadPosts = async () => {
    const result = await getAllPosts();
    if (result.success) {
      setPosts(result.data);
    }
  };

  return (
    <View>
      {/* Your JSX here */}
    </View>
  );
}
```

---

## ⚠️ Important Notes

1. **JSONPlaceholder is a Mock API**: 
   - All data is simulated
   - POST/PUT/DELETE operations don't persist on the server
   - Ideal for testing and learning

2. **No Authentication Required**:
   - JSONPlaceholder is publicly accessible
   - No API keys or credentials needed

3. **Limitations**:
   - Data is reset daily
   - No real database operations
   - For testing purposes only

4. **Network Dependency**:
   - Requires active internet connection
   - Uses native `fetch` API for HTTP requests

---

## 🛠️ Troubleshooting

### Common Issues

**Issue**: Getting network error
- **Solution**: Check your internet connection

**Issue**: Response shows empty or unexpected data
- **Solution**: Verify the ID exists (posts: 1-100, users: 1-10)

**Issue**: POST request shows different ID than expected
- **Solution**: Normal - JSONPlaceholder simulates IDs sequentially

---

## 📚 Resources

- **JSONPlaceholder Official**: https://jsonplaceholder.typicode.com
- **React Native Fetch API**: https://reactnative.dev/docs/network
- **HTTP Methods**: https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods

---

## ✨ Next Steps

You can extend this project by:
- Adding error handling with Toasts/Snackbars
- Implementing local state management (Redux, Context API)
- Caching API responses
- Adding pagination for large datasets
- Creating a database screen to persist data locally
- Adding real-time API testing with custom parameters

---

**Happy API Testing! 🚀**

# Blog Platform with Comments

A simple full-stack blog platform built using **Node.js**, **Express.js**, **MongoDB**, and **Vanilla JavaScript**. Users can register, log in, create blog posts, edit or delete their own posts, and interact through comments.

---

## Features

* User Registration
* User Login with JWT Authentication
* Create Blog Posts
* View All Blog Posts
* Edit Blog Posts
* Delete Blog Posts
* Add Comments
* View Comments
* Delete Comments
* MongoDB Database Integration
* RESTful API Architecture

---

## Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* JSON Web Token (JWT)
* bcryptjs

---

## Project Structure

```text
blog-platform/
│
├── models/
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
│
├── routes/
│   ├── auth.js
│   ├── posts.js
│   └── comments.js
│
├── public/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── .env
├── .gitignore
└── README.md
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/blog-platform.git
```

### 2. Navigate to the project folder

```bash
cd blog-platform
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blog-platform
JWT_SECRET=mysecretkey123
```

### 5. Start MongoDB

Make sure MongoDB is running locally.

### 6. Run the application

```bash
npm start
```

or

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5000
```

---

## API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |

### Blog Posts

| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| GET    | `/api/posts`     | Get all posts |
| POST   | `/api/posts`     | Create a post |
| PUT    | `/api/posts/:id` | Update a post |
| DELETE | `/api/posts/:id` | Delete a post |

### Comments

| Method | Endpoint                | Description             |
| ------ | ----------------------- | ----------------------- |
| GET    | `/api/comments/:postId` | Get comments for a post |
| POST   | `/api/comments`         | Add a comment           |
| DELETE | `/api/comments/:id`     | Delete a comment        |

---

## Screenshots

You can add screenshots here after running the project.

* Home Page
* Register Page
* Login Page
* Dashboard
* Blog Posts
* Comments Section

---

## Future Improvements

* User Profile Page
* Search Blog Posts
* Categories and Tags
* Image Upload
* Rich Text Editor
* Like and Bookmark Posts
* Pagination
* Responsive UI Improvements
* Admin Dashboard

---

## Author

Developed as a beginner-friendly full-stack project using Node.js, Express.js, MongoDB, and JavaScript.


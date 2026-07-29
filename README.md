
# AI Learning Assistant

An AI-powered learning platform built with the MERN stack that helps Computer Science students learn programming concepts through interactive AI conversations, personalized learning roadmaps, quizzes, and study notes.

The goal of this project is to create a smart learning companion that provides beginner-friendly explanations, examples, code snippets, and structured learning resources.

---

## Features

### AI Chat Assistant
- Ask programming and Computer Science questions.
- Get beginner-friendly explanations.
- AI responses include:
  - Simple definitions
  - Real-life examples
  - Key concepts
  - Code examples
  - Summaries
- Markdown-based formatted responses.
- Syntax-highlighted code blocks.
- ChatGPT-style typing animation.

---

###  AI Learning Roadmap Generator
- Generate personalized learning paths.
- Enter any goal and get a structured roadmap.

Example:



Goal:
Become MERN Stack Developer

Output:
JavaScript → React → Node.js → Express → MongoDB → Projects



---

### AI Quiz Generator
- Generate quizzes for any topic.
- Creates multiple-choice questions.
- Includes answers and explanations.

Example topics:

- JavaScript
- React
- Data Structures
- Database Systems
- Computer Networks

---

### AI Notes Generator
- Convert any topic into organized study notes.
- Generates:
  - Definitions
  - Important concepts
  - Examples
  - Code snippets
  - Summaries

---
### Chat History
- Stores previous AI conversations.
- Users can review their learning sessions anytime.

---

### Authentication System
- User registration and login.
- JWT-based authentication.
- Protected routes.
- Secure password handling.

---

# Tech Stack

## Frontend

- React.js
- Vite
- React Router
- Axios
- React Markdown
- Syntax Highlighting
- CSS3

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt Password Hashing

## AI Integration

- AI API Integration
- Custom System Prompt Engineering
- Markdown Response Formatting

---

# Project Architecture

```text

AI-Learning-Assistant

│
├── client
│   │
│   ├── components
│   ├── pages
│   ├── services
│   ├── styles
│   └── api
│
│
└── server
│
├── controllers
├── models
├── routes
├── middleware
├── services
├── config
└── utils

```

---

# Installation & Setup

## Clone Repository

``` bash
git clone https://github.com/kashafsarfrazcs-dev/AI-Learning-Assistant.git
```

Move into project:

```bash
cd AI-Learning-Assistant
```

---

# Backend Setup

Go to server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create `.env` file:


PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

AI_API_KEY=your_ai_api_key


Start backend:

```bash
npm run dev
```

---

# Frontend Setup

Open another terminal:

```bash
cd client
```

Install dependencies:

```bash
npm install

```
Start frontend:

```bash
npm run dev
```

Application runs on:


http://localhost:5173


---

# Application Flow

```
User
 |
 |
Register/Login
 |
 |
Dashboard
 |
 |
Choose Feature
 |
 ├── AI Chat
 |
 ├── Roadmap Generator
 |
 ├── Quiz Generator
 |
 ├── Notes Generator
 |
 └── Chat History
 |
 |
AI Response
 |
 |
MongoDB Storage

```
---


#  Future Improvements

* Voice-based AI learning assistant
* Progress tracking dashboard
* User learning analytics
* AI-generated coding exercises
* AI interview preparation mode
* Dark/light theme support
* Deployment with cloud services

---

# Author

**Kashaf Sarfraz**

Computer Science Student
FAST-NUCES

---

# Support

If you like this project, consider giving it a star ⭐ on GitHub.

---
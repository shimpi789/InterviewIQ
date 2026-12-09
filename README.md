# InterviewIQ – AI-Powered Mock Interview Platform

InterviewIQ is an AI-powered interview preparation platform that helps users prepare for technical interviews by analyzing their resumes and generating personalized interview questions and answers using Large Language Models (LLMs).

The platform aims to make interview preparation smarter, more personalized, and accessible through AI-driven insights.

## 🚀 Features

- **Google Authentication:** Secure user authentication using Firebase Authentication.
- **Resume Analysis:** Upload your resume and get AI-powered analysis.
- **AI-Powered Interview Preparation:** Generate personalized interview questions and answers based on your resume.
- **LLM Integration:** Uses OpenRouter API to interact with Large Language Models.
- **User Dashboard:** Manage your interview preparation and track available credits.
- **Credit System:** Credit-based access to platform features.
- **Payment Integration:** Razorpay integration for purchasing credits.

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer

### AI Integration
- OpenRouter API
- Large Language Models (LLMs)

### Authentication & Payments
- Firebase Authentication (Google Sign-In)
- Razorpay Payment Gateway

## 🏗️ Project Architecture

```text
InterviewIQ/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── .env
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── index.js
│   └── .env
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/shimpi789/InterviewIQ.git
cd InterviewIQ
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the server directory and configure:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Use the actual environment variable names expected by your backend code.

### 3. Start the backend

```bash
npm run dev
```

Backend runs on:

`http://localhost:8000`

### 4. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

Configure your frontend `.env` with the required Firebase configuration and Razorpay Key ID.

```env
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Add the Firebase environment variables according to your Firebase configuration file.

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔑 Environment Variables

The application requires configuration for:

- MongoDB connection.
- JWT authentication.
- Firebase Authentication.
- OpenRouter API.
- Razorpay payment gateway.

**Important:** Never commit `.env` files, API keys, database credentials, or payment secrets to GitHub.

## 🌐 Deployment

The project is deployed using:

- **Frontend:** Render
- **Backend:** Render
- **Database:** MongoDB Atlas

## 🎯 Project Objective

The main objective of InterviewIQ is to simplify interview preparation through Artificial Intelligence. By analyzing a candidate's resume and generating relevant interview questions and answers, the platform helps candidates practice more effectively and prepare with greater confidence.

## 👩‍💻 Author

**Shimpi Rajawat**

GitHub: https://github.com/shimpi789

---

⭐ If you find this project interesting, feel free to explore the repository!

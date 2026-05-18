# AI-Based Employee Performance Analytics & Recommendation System

A complete MERN stack web application with AI integration for analyzing employee performance and getting automated recommendations.

## Features
- **Authentication**: JWT-based secure Login & Signup.
- **Employee Management**: Add, View, Edit, and Delete employee records.
- **Search & Filter**: Search employees easily by department.
- **AI Recommendation**: Uses AI (OpenRouter/OpenAI API) to analyze employee skills, score, and experience to recommend promotions, training, and rank the employee.

## Technologies Used
- **Frontend**: React.js (Hooks, React Router), Vanilla CSS, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **AI Integration**: OpenRouter API (GPT-3.5)

## Prerequisites
- Node.js installed
- MongoDB installed and running locally (or MongoDB Atlas URI)
- OpenRouter API Key (or OpenAI API Key)

## Project Structure
- `/client` - React frontend
- `/server` - Node.js/Express backend

## Setup Instructions

### 1. Database & Environment Setup
1. Open the `/server` folder.
2. Rename `.env.example` to `.env`.
3. Update `.env` with your actual MongoDB URI, JWT Secret, and OpenRouter API Key.

### 2. Backend Setup
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm run dev
   ```
   (Server will run on `http://localhost:5000`)

### 3. Frontend Setup
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
   (App will open at `http://localhost:3000`)

## Usage / Exam Demo
1. Register a new user account.
2. Login to access the dashboard.
3. Click "Add Employee" and create some dummy employee profiles.
4. Go to Dashboard to see the list. Test the "Search by Department" functionality.
5. Click on **AI Analysis** for any employee. The AI will provide personalized feedback and promotion recommendations based on their performance score and experience.

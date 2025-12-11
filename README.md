# Task Tracker

A full-stack Task Tracker application built with **Node.js + Express (backend)** and **React + Vite (frontend)**. This application allows users to create, edit, delete, and manage tasks with features like filtering (All, Completed, Pending) and task status updates.

---

## 🚀 Project Structure

```
TASK-TRACKER-PENTHARA/
│
├── backend/
│   ├── controllers/
│   │   └── taskController.js
│   ├── data/
│   ├── routes/
│   │   └── tasks.js
│   ├── utils/
│   │   └── helper.js
│   ├── app.js
│   ├── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── DeleteModal.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   └── TaskList.jsx
│   │   ├── pages/
│   │   │   └── HomePage.jsx
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── utils/
│   │   │   └── helper.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   ├── package.json
│   ├── vite.config.js
│
├── README.md
└── .gitignore
```

---

## 📦 Installation

### 1. Clone the repository
```bash
git clone https://github.com/ravi-kumar001/TASK-TRACKER-PENTHARA.git
cd TASK-TRACKER-PENTHARA
```

---

## 🛠 Backend Setup

### Install dependencies
```bash
cd backend
npm install
```

## 🎨 Frontend Setup

### Install dependencies
```bash
cd ../frontend
npm install
```

### Now Start your backend server And frontend Server Both Using concurrently
```bash
npm start
```
The backend will run at:
```
http://localhost:4000
```

---

## ✨ Features
- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed or pending
- Filter tasks by All / Completed / Pending
- Simple and clean UI (React + Vite)
- Backend API for task management

---

## 📡 API Endpoints

### **Base URL:** `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all tasks |
| POST | `/` | Create a new task |
| PUT | `/:id` | Update a task |
| DELETE | `/:id` | Delete a task |

---

## 🧪 Scripts
### Backend Scripts
```json
npm start
```
Starts the backend server.

### Frontend Scripts
```json
npm start
```
Starts the React app using Vite.

---

## 🔧 Technologies Used
### Backend
- Node.js
- Express.js

### Frontend
- React.js
- Vite
- Axios
- TailWind CSS

---

## 📌 Notes
- Ensure both backend and frontend are running simultaneously.
- Adjust CORS settings if needed.

---

## 📄 License
This Assignment is Only for Penthara Technology.

---

## 👨‍💻 Author
Ravi Kumar


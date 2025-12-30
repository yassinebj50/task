# Task Master - Premium Angular Todo App

Task Master is a modern, high-performance To-Do application built with **Angular 17**. It features a stunning **glassmorphic UI**, vibrant gradients, and a seamless user experience powered by **SweetAlert2** and a **JSON-Server** mock backend.

![Task Master Dashboard](src/assets/screenshots/dashboard.png)

## ✨ Features

- **Premium Design**: Modern glassmorphism with high-contrast text and vibrant backgrounds.
- **Smart Feedback**: Interactive notifications using SweetAlert2 for all actions (Add, Update, Delete).
- **Persistent Storage**: Data is saved to a local JSON database and persists across reloads.
- **Live Search**: Instantly filter your tasks by typing in the search bar.
- **Responsive Layout**: Designed to look great on both desktop and mobile devices.

## � Screenshots

| Dashboard View | Edit Task Modal |
|:---:|:---:|
| ![Dashboard](src/assets/screenshots/dashboard.png) | ![Edit Modal](src/assets/screenshots/edit-modal.png) |

| Delete Confirmation | Empty State |
|:---:|:---:|
| ![Delete Confirm](src/assets/screenshots/delete-confirm.png) | ![Empty State](src/assets/screenshots/empty-state.png) |

## 🛠️ Built With

These are the main packages and versions used in this project:

| Package | Version |
|:---|:---|
| **Angular (Core/CLI)** | `^17.3.0` |
| **Bootstrap** | `^5.3.8` |
| **SweetAlert2** | `^11.26.17` |
| **JSON Server** | `^1.0.0-beta.3` |
| **RxJS** | `~7.8.0` |
| **TypeScript** | `~5.4.2` |

## �🚀 Installation & Setup

Follow these steps to get your local development environment running:

### 1. Prerequisites
Ensure you have **Node.js** and **npm** installed on your machine.

### 2. Clone the Repository
```bash
git clone https://github.com/yassinebj50/task.git
cd task
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Install Global Utilities (Optional but Recommended)
For the backend mock server:
```bash
npm install -g json-server
```

## 🛠️ Running the Application

To run the project, you need to start **both** the Angular development server and the mock JSON database.

### Step 1: Start the JSON Server (Backend)
Open a terminal in the project root and run:
```bash
json-server --watch db.json
```
_The server will run on [http://localhost:3000](http://localhost:3000)._

### Step 2: Start the Angular Server (Frontend)
Open another terminal in the project root and run:
```bash
ng serve
```
_Navigate to [http://localhost:4200](http://localhost:4200) to see the app._

## 📊 Technical Details

### Backend (db.json)
The application uses a `db.json` file as a mock database. The `json-server` utility creates a RESTful API from this file, allowing the Angular service to perform full CRUD (Create, Read, Update, Delete) operations.

---
*Created with ❤️ by [Yassine Bouj](https://github.com/yassinebj50)*

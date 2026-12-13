# 📚 StudySphere — Student Task Manager

**A student productivity and task management web application built with HTML5, CSS3, JavaScript and Alpine.js 3.14.1.**

StudySphere helps students organise academic responsibilities, manage deadlines, monitor their progress and keep track of completed and pending tasks through a clean, responsive interface.

This project was developed for the **Oasis Infobyte Web Development and Designing Internship — Level 2, Task 3**.

---

## ✨ Features

### User Authentication
- User registration and login.
- Individual user accounts.
- Password hashing using the Web Crypto API (SHA-256 with salt).
- Authentication guards for protected pages.

### Dashboard
- Overview of total, pending, completed and overdue tasks.
- Task progress indicator.
- Upcoming deadlines.
- Tasks due today.
- Recent tasks.

### Task Management
- Create new tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed.
- Reopen completed tasks.
- Store tasks separately for each user.

### Categories and Priorities
- Assignment
- Examination
- Project
- Study Session
- Research
- Personal
- Other

Priority levels:
- High
- Medium
- Low

### Search and Filtering
- Search tasks by text.
- Filter by category.
- Filter by priority.
- Filter by status.
- Sort tasks using six available sorting options.

### Calendar
- Monthly calendar view.
- Priority indicators.
- Tasks displayed for individual dates.

### Additional Features
- Dark mode with persistent preferences.
- Responsive layout.
- Mobile navigation drawer.
- Notifications for overdue and due-today tasks.
- Profile editing.
- Clear-all-tasks option.
- Account deletion.

---

## 🧰 Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript (ES2020) | Application logic |
| Alpine.js 3.14.1 | Reactive user interface |
| Web Crypto API | SHA-256 password hashing |
| localStorage | Browser-based data persistence |
| jsDelivr CDN | Loading Alpine.js |

**Architecture:** Multi-page frontend application.

**Backend:** None.

**Build tools:** None required.

**Package manager:** No npm dependencies required.

---

## 📁 Project Structure

```text
WebDev-L2-Task3-StudySphere/
│
├── app/
│   ├── calendar.html
│   ├── completed.html
│   ├── dashboard.html
│   ├── pending.html
│   ├── settings.html
│   └── tasks.html
│
├── css/
│   ├── base.css
│   ├── components.css
│   ├── layout.css
│   └── pages.css
│
├── js/
│   ├── auth.js
│   ├── config.js
│   ├── date.js
│   ├── guard.js
│   ├── icons.js
│   ├── shell.js
│   ├── storage.js
│   ├── stores.js
│   ├── tasks.js
│   ├── theme.js
│   ├── ui.js
│   │
│   └── pages/
│       ├── calendar.js
│       ├── dashboard.js
│       ├── landing.js
│       ├── login.js
│       ├── register.js
│       ├── settings.js
│       └── tasks.js
│
├── screenshots/
│
├── index.html
├── login.html
├── register.html
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser.
- An internet connection to load Alpine.js from the jsDelivr CDN.
- A local HTTP server.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/mhlengithabede46-afk/OIBSIP.git
```

2. Navigate to the StudySphere project directory:

```bash
cd OIBSIP/WebDev-L2-Task3-StudySphere
```

3. Start a local HTTP server.

**Option A — Python**

```bash
py -m http.server 8000
```

**Option B — Node.js**

```bash
npx serve .
```

4. Open the application in your browser:

```text
http://localhost:8000
```

For the Node.js option, use the local address displayed by the server.

**Important:** Run the application through a local HTTP server rather than opening the HTML files directly using `file://`.

---

## 🖼️ Screenshots

The following screenshots demonstrate the main pages and functionality of StudySphere.

### Landing Page

![StudySphere Landing Page](screenshots/Landing%20page.png)

![StudySphere Landing Page - Alternative](screenshots/Landing%20page%202.png)

### Authentication

![Login Page](screenshots/Login%20page.png)

![Registration Page](screenshots/registration%20page.png)

### Dashboard

![Dashboard](screenshots/Dashboard.png)

![Dashboard with Created Task](screenshots/Dashboard%20with%20created%20task.png)

### Task Management

![Create Task](screenshots/Create%20task.png)

![My Tasks](screenshots/My%20Task%20tab.png)

![Pending Tasks](screenshots/Pending%20task.png)

![Completed Tasks](screenshots/Completed%20tasks.png)

### Calendar and Settings

![Calendar](screenshots/Calender%20tab.png)

![Settings and Theme](screenshots/setting%20mode%20tab.png)

### Additional Pages

![About Us](screenshots/About%20us.png)

![How It Works](screenshots/How%20it%20works.png)

---

## 🔐 Security and Data Storage

StudySphere uses browser `localStorage` to store user accounts, tasks and preferences.

Passwords are hashed using SHA-256 with salt through the Web Crypto API.

**Important security limitation:** This is a demonstration and portfolio project. Authentication and data storage are implemented entirely in the browser. Client-side password hashing and localStorage do not provide production-grade authentication or secure server-side data protection.

The application should therefore be used for demonstration and learning purposes, not for storing sensitive personal information.

---

## 🎯 Project Objectives

The main objectives of StudySphere are to:

- Help students organise academic tasks.
- Improve task and deadline management.
- Provide a central dashboard for monitoring progress.
- Make task management accessible through a responsive interface.
- Demonstrate practical frontend development using HTML, CSS, JavaScript and Alpine.js.

---

## 👨‍💻 Internship Information

| Detail | Information |
|---|---|
| Organisation | Oasis Infobyte |
| Internship Track | Web Development and Designing |
| Level | Level 2 |
| Task | Task 3 |
| Project | StudySphere — Student Task Manager |
| Technologies | HTML5, CSS3, JavaScript and Alpine.js |

---

## 📌 Future Improvements

Possible future enhancements include:

- Backend integration.
- Secure server-side authentication.
- Cloud-based data storage.
- Task reminders and email notifications.
- Synchronisation across devices.

---

## 📄 License

This project was developed as part of the Oasis Infobyte internship and is intended for educational and portfolio demonstration purposes.
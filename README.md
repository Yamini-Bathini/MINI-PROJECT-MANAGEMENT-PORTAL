<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" />
</div>

<br />

<div align="center">
  <h1>📋 FlowTasks — Task Management Portal</h1>
  <p>A full-stack, production-grade task management application with JWT authentication, real-time analytics, role-based access control, and a premium SaaS UI — purpose-built for the o2h full-stack developer assessment.</p>

  <p>
    <strong>⭐ Features at a glance:</strong>
  </p>
  <p>
    🔐 JWT Auth &nbsp;·&nbsp; 📊 Analytics Dashboard &nbsp;·&nbsp; 🔍 Search & Filter &nbsp;·&nbsp; 📄 Pagination &nbsp;·&nbsp; 🌙 Dark Mode &nbsp;·&nbsp; 🎯 Drag & Drop Kanban &nbsp;·&nbsp; 📅 Due Dates &nbsp;·&nbsp; ⌨️ Keyboard Shortcuts
  </p>
</div>

---

## 🔑 Demo Credentials

Use these accounts to explore the app without registering:

| Role | Email | Password | Permissions |
|------|-------|----------|-------------|
| 👑 **Admin** | `admin@taskmanager.com` | `admin123` | Full access — create/edit/delete tasks, manage users, view analytics |
| 👔 **Manager** | `manager@taskmanager.com` | `admin123` | Create and edit tasks, view analytics |
| 👤 **Employee** | `employee@taskmanager.com` | `admin123` | View and manage own tasks |

---

## 🚀 Live Demo

> _Coming soon — deploy instructions in [Deployment](#-deployment) section._

---

## ✨ Features

### ✅ Core Requirements (Assessment Spec)

| Feature | Status |
|---------|--------|
| View all tasks in cards/table format | ✅ |
| Each task shows title, description, status, created date | ✅ |
| Create new task with validation (title required, description ≥ 20 chars) | ✅ |
| Mark task as completed | ✅ |
| Delete task with confirmation | ✅ |
| Filter tasks by status (All / Pending / In Progress / Completed) | ✅ |
| Search tasks by title (case-insensitive) | ✅ |
| Dashboard with statistics (total, pending, completed) | ✅ |
| Responsive design (mobile, tablet, desktop) | ✅ |
| Loading indicators during data fetch | ✅ |
| Empty state when no tasks exist | ✅ |
| Dark mode toggle | ✅ |

### 🏆 Advanced Features (Exceeds Spec)

| Feature | Details |
|---------|---------|
| 🔐 **JWT Authentication** | Register, login, token refresh, protected routes |
| 👥 **Role-Based Access Control** | Admin / Manager / Employee roles with permissions |
| 📊 **Analytics Dashboard** | 4 interactive charts (Pie, Bar, Area, Line) with Recharts |
| 📅 **Due Dates** | Date picker, overdue highlights, countdown indicators |
| ⌨️ **Keyboard Shortcuts** | `⌘K` focus search, `⌃N` new task, `Esc` close modals |
| 🎯 **Drag & Drop Kanban** | Task board with `@dnd-kit` — drag to change status |
| 3️⃣ **3D Tilt Cards** | Interactive card parallax on hover (Tilt3D component) |
| 🪟 **Glassmorphism Auth** | Premium login/register with Three.js 3D scene |
| 📄 **Pagination** | Server-side pagination with page controls |
| 🔄 **Sort by Date** | Newest / oldest toggle |
| 🛡️ **Admin Panel** | User management with role promotion/demotion |
| 🎨 **Premium SaaS Theme** | 600+ lines of custom CSS with gradients, glass effects |

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI Library with hooks, context, and functional components |
| **Vite 5** | Ultra-fast dev server and build tool |
| **React Router 6** | Client-side routing with protected routes |
| **Axios** | HTTP client with JWT interceptors |
| **Framer Motion 12** | Page transitions, staggered animations, micro-interactions |
| **Bootstrap 5** | Responsive grid and base components |
| **Recharts** | Interactive charts (Pie, Bar, Area, Line) |
| **Three.js / @react-three/fiber** | 3D scene on auth pages |
| **@dnd-kit** | Drag-and-drop Kanban board |
| **Bootstrap Icons** | Icon library |

### Backend

| Technology | Purpose |
|-----------|---------|
| **Node.js** | JavaScript runtime |
| **Express 4** | REST API framework |
| **MySQL2** | Database driver with connection pooling |
| **JWT (jsonwebtoken)** | Token-based authentication |
| **bcryptjs** | Password hashing |
| **Jest + Supertest** | Unit testing (11 passing tests) |

### Database

| Technology | Purpose |
|-----------|---------|
| **MySQL** | Relational database with indexed columns |

---

## 📂 Project Structure

```
task-manager/
├── backend/
│   ├── config/
│   │   └── db.js                 # MySQL connection pool
│   ├── controllers/
│   │   ├── authController.js     # Register, login, role management
│   │   └── taskController.js     # CRUD, search, sort, pagination
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT verification + role authorization
│   │   └── errorHandler.js       # Centralized error handling
│   ├── models/
│   │   ├── taskModel.js          # Task database queries
│   │   └── userModel.js          # User database queries
│   ├── routes/
│   │   ├── authRoutes.js         # Auth + user management routes
│   │   └── taskRoutes.js         # Task CRUD routes
│   ├── tests/
│   │   └── auth.test.js          # 11 authentication tests
│   ├── server.js                 # Express app entry point
│   ├── .env.example              # Environment variable template
│   └── package.json
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── logo.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthLayout.jsx        # Auth page layout with 3D background
│   │   │   ├── AuthScene3D.jsx       # Three.js 3D scene for auth pages
│   │   │   ├── AuthSpotlight.jsx     # Interactive spotlight effect
│   │   │   ├── FloatingShapes3D.jsx  # Animated shapes on main app
│   │   │   ├── ParticleBackground.jsx # Canvas particle system
│   │   │   ├── ProgressBar.jsx       # Dashboard progress indicator
│   │   │   ├── ProtectedRoute.jsx    # Auth + role guard wrapper
│   │   │   ├── Sidebar.jsx           # Collapsible navigation sidebar
│   │   │   ├── StatsCard.jsx         # Animated stat counter card
│   │   │   ├── TaskCard.jsx          # Task display card (reusable)
│   │   │   ├── TaskDetailModal.jsx   # Task detail view modal
│   │   │   ├── TaskEditModal.jsx     # Task edit form modal
│   │   │   ├── Tilt3D.jsx            # 3D tilt hover effect wrapper
│   │   │   └── TopBar.jsx            # Top navigation bar with search
│   │   ├── context/
│   │   │   ├── AuthContext.jsx       # Auth state + JWT management
│   │   │   └── ToastContext.jsx      # Toast notification system
│   │   ├── pages/
│   │   │   ├── AddTask.jsx           # Create new task form
│   │   │   ├── Analytics.jsx         # Charts and metrics dashboard
│   │   │   ├── Dashboard.jsx         # Main dashboard with stats
│   │   │   ├── ForgotPassword.jsx    # Password reset page
│   │   │   ├── Login.jsx             # Premium login page
│   │   │   ├── Register.jsx          # Registration with password strength
│   │   │   ├── Settings.jsx          # Theme, preferences, admin panel
│   │   │   └── Tasks.jsx             # Full task list with grid/table views
│   │   ├── services/
│   │   │   └── taskService.js        # Axios API layer
│   │   ├── App.jsx                   # Root component with routing
│   │   ├── App.css                   # 700+ line design system
│   │   └── main.jsx                  # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── database/
│   └── schema.sql                # Schema, indexes, sample data (8 tasks)
├── .gitignore
├── package.json                  # Root scripts (install:all, dev)
└── README.md                     # ← You are here
```

---

## 🔧 Installation Guide

### Prerequisites

- **Node.js** v18 or higher
- **MySQL** v8.0 or higher
- **npm** v9 or higher

### Step 1: Clone & Enter

```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

### Step 2: Database Setup

```bash
# Log into MySQL
mysql -u root -p

# Inside the MySQL prompt:
SOURCE database/schema.sql;
USE task_manager;
SELECT * FROM tasks;   # Verify 8 sample tasks
```

### Step 3: Environment Variables

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=task_manager
DB_PORT=3306
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this
```

### Step 4: Install Dependencies

```bash
npm run install:all
```

### Step 5: Start the Application

```bash
npm run dev
```

This single command starts both servers concurrently:
- **Backend API** → `http://localhost:5000`
- **Frontend** → `http://localhost:3000`

> **Default accounts** (seeded in schema.sql):
> - Admin: `admin@taskmanager.com` / `admin123`
> - Manager: `manager@taskmanager.com` / `admin123`
> - Employee: `employee@taskmanager.com` / `admin123`

---

## 📡 API Documentation

### Health Check

```
GET /api/health
→ { "success": true, "message": "Server is running", "timestamp": "..." }
```

### Authentication

```
POST /api/auth/register     → Register new user (role: employee)
POST /api/auth/login        → Login, returns JWT token
GET  /api/auth/me           → Get current user (requires token)
GET  /api/auth/users        → List all users (admin only)
PUT  /api/auth/users/:id/role → Update user role (admin only)
```

### Tasks

```
GET    /api/tasks          → List tasks (search, status, sort, page, limit)
GET    /api/tasks/stats    → Dashboard statistics
GET    /api/tasks/:id      → Get single task
POST   /api/tasks          → Create task (admin/manager)
PUT    /api/tasks/:id      → Update task (admin/manager)
DELETE /api/tasks/:id      → Delete task (admin only)
```

**Create Task Request:**
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page with email and password fields.",
  "status": "Pending",
  "due_date": "2024-02-15"
}
```

**Validation:**
| Field | Rule |
|-------|------|
| title | Required |
| description | Required, minimum 20 characters |
| status | Required (Pending / In Progress / Completed) |

---

## 🗄️ Database Design

### Tables

**users** — Authentication & role management

| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(255) | UNIQUE, NOT NULL, INDEX |
| password | VARCHAR(255) | NOT NULL |
| role | ENUM('admin','manager','employee') | DEFAULT 'employee', INDEX |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**tasks** — Core task management

| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| title | VARCHAR(255) | NOT NULL |
| description | TEXT | NOT NULL |
| status | VARCHAR(50) | NOT NULL, DEFAULT 'Pending', INDEX |
| due_date | DATE | DEFAULT NULL, INDEX |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP, INDEX |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP |

### Indexes

- `idx_email` on users.email — Fast login lookups
- `idx_role` on users.role — Quick role-based queries
- `idx_status` on tasks.status — Efficient status filtering
- `idx_due_date` on tasks.due_date — Overdue task queries
- `idx_created_at` on tasks.created_at — Sort performance

---

## 🧪 Testing

```bash
# Run all backend unit tests (11 tests)
cd backend
npm test

# Verify frontend build
cd frontend
npm run build
```

### Test Coverage

| Test Suite | Tests | Description |
|-----------|-------|-------------|
| Auth | 11 | Register (validation, duplicate), Login (success, failure), Protected routes |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘K` / `Ctrl+K` | Focus the search bar |
| `⌃N` / `Ctrl+N` | Navigate to Create Task |
| `Esc` | Close any open modal |

---

## 🚀 Deployment

### Backend (Render / Railway / Fly.io)

1. Push code to GitHub
2. Connect repository to your hosting provider
3. Set environment variables in the hosting dashboard
4. Provision a MySQL database (e.g., PlanetScale, Aiven, ClearDB)
5. Run `database/schema.sql` on the production database

### Frontend (Vercel / Netlify)

1. Update `vite.config.js` proxy target to production API URL
2. Build: `cd frontend && npm run build`
3. Deploy the `dist/` folder

---

## 🔮 Future Roadmap

- [x] JWT Authentication with role-based access
- [x] Dashboard statistics with animated counters
- [x] Search, pagination, and sort
- [x] Dark mode with system preference detection
- [x] Due dates with overdue warnings
- [x] Keyboard shortcuts
- [ ] File attachments on tasks
- [ ] Activity / audit log
- [ ] Email notifications for overdue tasks
- [ ] Team collaboration (task assignment to users)

---

## 📝 Commit History (Recommended)

```
Initial project setup
Implemented task APIs
Added React Dashboard
Integrated frontend with backend
Added JWT authentication
Added role-based access control
Added analytics dashboard
Added drag-and-drop Kanban board
Added due dates and overdue tracking
Added keyboard shortcuts
Updated README with documentation
```

---

## 📸 Screenshots

| Dashboard | Tasks (Grid) | Tasks (Table) |
|-----------|-------------|---------------|
| ![Dashboard](screenshots/dashboard.png) | ![Tasks Grid](screenshots/tasks-grid.png) | ![Tasks Table](screenshots/tasks-table.png) |

| Add Task | Analytics | Settings |
|----------|-----------|----------|
| ![Add Task](screenshots/add-task.png) | ![Analytics](screenshots/analytics.png) | ![Settings](screenshots/settings.png) |

| Login | Register |
|-------|----------|
| ![Login](screenshots/login.png) | ![Register](screenshots/register.png) |

---

<div align="center">
  <p>Built with ❤️ for the o2h Full Stack Developer Assessment</p>
  <p>
    <sub>React · Node.js · Express · MySQL · JWT · Framer Motion · Three.js · Recharts</sub>
  </p>
</div>

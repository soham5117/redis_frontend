# Redis Session Demo — Frontend

A React frontend to showcase a Spring Boot + Redis session management project.

## 📁 Project Structure

```
src/
├── api/
│   └── api.js                        # All API calls (fetch wrappers)
│
├── components/
│   ├── layout/
│   │   ├── Header.jsx                # Sticky header with session badge
│   │   ├── Footer.jsx                # Footer with tips
│   │   ├── Hero.jsx                  # Page hero / title section
│   │   └── SessionBadge.jsx          # Live session status indicator
│   │
│   ├── auth/
│   │   ├── LoginCard.jsx             # Login + Logout form (POST /user/login)
│   │   ├── SessionInfoCard.jsx       # Session data viewer (GET /user/me)
│   │   └── SessionFlowDiagram.jsx    # Visual session lifecycle diagram
│   │
│   ├── admin/
│   │   └── AdminCard.jsx             # Admin route + all users (GET /api/admin)
│   │
│   ├── profile/
│   │   └── ProfileCard.jsx           # Protected profile (GET /user/profile)
│   │
│   ├── user/
│   │   └── AddUserCard.jsx           # Create user form (POST /user/add)
│   │
│   └── common/
│       ├── Spinner.jsx               # Loading spinner
│       ├── ResponseLog.jsx           # API response terminal display
│       └── Alert.jsx                 # Info / warn / error alerts
│
├── pages/
│   └── Dashboard.jsx                 # Composes all cards into the dashboard grid
│
├── styles/
│   └── global.css                    # All styles, tokens, and animations
│
├── App.jsx                           # Root component — manages session state
└── main.jsx                          # React entry point
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server (proxies /user and /api to localhost:8080)
npm run dev
```

## ⚙️ Configuration

- Change the backend URL in `src/api/api.js`:
  ```js
  const API_BASE = "http://localhost:8080";
  ```
- Or use the Vite proxy in `vite.config.js` and set `API_BASE = ""` for relative paths.

## 🛠️ Tech Stack

| Layer     | Technology          |
|-----------|---------------------|
| Frontend  | React 18 + Vite     |
| Backend   | Spring Boot 3       |
| Session   | Redis               |
| Styling   | Pure CSS Variables  |
| Fonts     | Syne + DM Mono      |

## 🔑 Features Demonstrated

- **Login → Session Created** in Redis
- **Protected endpoints** return `Unauthorized` without a session
- **Role-based access** — Admin route rejects non-ADMIN roles
- **Session restore** on page reload (cookie auto-sent)
- **CRUD** — Create, Read, Delete users stored in Redis

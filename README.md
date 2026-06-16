# South Korea Internet History - Web Development Project

> A multi-page interactive website on the history of the internet in South Korea, 
> built with a Node/Express.js backend serving JSON data via REST API endpoints, 
> and a Handlebars-templated frontend with responsive design.

**Tech Stack:** HTML · CSS · JavaScript · Node.js · Express.js · Handlebars.js · JSON

**Quality:** W3C HTML validation passed on all pages · Lighthouse accessibility score 100% (desktop & mobile)

📄 **[View Full Project Report](docs/report.pdf)**

## Running the Project

### 1. Start the Backend Server
```bash
cd backend
npm install
npm start
```

API endpoints available at:
- `http://localhost:3000/api/timeline`
- `http://localhost:3000/api/bcn`
- `http://localhost:3000/api/cybersecurity`
- `http://localhost:3000/api/gaming`

### 2. Start the Frontend
Open `frontend/index.html` with the VS Code Live Server extension.

## Features
- Interactive timeline of key events (2000–2019) with next/back navigation
- Parallax scrolling background on the cybersecurity page
- Horizontally scrolling gaming achievements section
- Responsive layout with hamburger dropdown menu on mobile
- Spinning South Korea flag CSS animation
- JSON data validation before rendering (type and presence checks)
- W3C HTML validation passed on all pages
- Lighthouse accessibility score of 100% on all pages (desktop and mobile)

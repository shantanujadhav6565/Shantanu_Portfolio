# 👨‍💻 Shantanu Jadhav — Developer Portfolio

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/CSS3-Custom%20Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
</p>

<p align="center">
  A personal developer portfolio designed and developed to showcase my skills, projects, education, and journey as a Computer Science Engineering student.
</p>

<p align="center">
  <a href="https://shantanu-portfolio-6565.vercel.app/">🌐 Live Portfolio</a> •
  <a href="https://github.com/shantanujadhav6565">GitHub</a> •
  <a href="https://www.linkedin.com/in/shantanu-jadhav-137634310/">LinkedIn</a>
</p>

---

## 🚀 About the Project

This is my personal developer portfolio — built from scratch to present my work, technical skills, and development journey in one place.

Instead of using a ready-made portfolio template, I developed the frontend using **React, Vite, and custom CSS**, with animated interactions and a responsive layout.

The goal is simple: make it easy for recruiters, developers, and collaborators to explore my work and connect with me.

## ✨ Highlights

- 🎨 Modern, clean, and professional interface
- 📱 Responsive layout for desktop, tablet, and mobile
- ⚡ Fast frontend powered by React and Vite
- 🎬 Smooth scroll-based animations using Framer Motion
- 🧑‍💻 Personal introduction and developer profile
- 🛠️ Categorized technical skills showcase
- 🚀 Featured projects with technologies and key features
- 🎓 Academic background and education section
- 📄 Resume download functionality
- 📧 Direct email contact through email links
- 💬 WhatsApp direct messaging
- 🌐 GitHub, LinkedIn, and social profile links
- 🧭 Interactive navigation with mobile menu

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based frontend development |
| Vite 8 | Fast development server and production build |
| JavaScript (ES6+) | Application logic |
| HTML5 | Website structure |
| CSS3 | Custom styling and responsive layouts |
| Framer Motion | UI animations and transitions |
| React Icons | Interface icons |
| Git & GitHub | Version control and source code management |
| Vercel | Frontend deployment |

---

## 💼 Featured Projects

### 01. StayNest

**Full Stack Accommodation Listing Platform**

A web application where users can explore accommodation listings, create their own listings, and manage properties.

**Technologies:** Node.js · Express.js · MongoDB · Mongoose · EJS · Bootstrap

**Key Features**
- User authentication and authorization
- Create, read, update, and delete listings
- Image upload and cloud image management
- Session-based access control
- Responsive user interface

🔗 [Live Demo](https://staynest-34ll.onrender.com/listings)  
💻 [Source Code](https://github.com/shantanujadhav6565/StayNest)

---

### 02. VeloCity

**Smart Public Transportation Application — In Development**

A passenger transportation application inspired by PMPML services, designed to make public transport more accessible and convenient.

**Technologies:** React.js · Node.js · Express.js · MongoDB · Leaflet Maps · REST APIs

**Planned Features**
- Bus route search and route information
- Nearby bus stops
- Live bus tracking and arrival prediction
- Digital ticket booking with QR codes
- Passenger, Admin, Driver, and Conductor roles
- Crowd and boarding management

💻 [Source Code](https://github.com/shantanujadhav6565/VeloCity-Passenger)

<sub>Status: Currently under development as a college major project.</sub>

---

## 📂 Portfolio Sections

| Section | What it showcases |
|---|---|
| Home | Introduction, developer role, and resume |
| Skills | Programming languages, web technologies, backend, and tools |
| Projects | Featured projects, technologies, and source code |
| About | Personal introduction and academic background |
| Contact | Email, Gmail browser, and WhatsApp options |
| Footer | Quick navigation, social links, and resume access |

---

## 🖥️ Run Locally

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/shantanujadhav6565/Shantanu_Portfolio.git
```

### 2. Navigate to the Frontend

```bash
cd Shantanu_Portfolio/client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 5. Create a Production Build

```bash
npm run build
```

### 6. Preview the Production Build

```bash
npm run preview
```

The production-ready files are generated inside the `dist/` directory.

---

## 🌐 Deployment

The portfolio frontend is deployed using **Vercel**.

### Vercel Configuration

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `client` |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

The frontend can be deployed as a static website. Its direct email and WhatsApp links do not require a database or backend server.

---

## 📁 Project Structure

```text
Shantanu_Portfolio/
│
├── client/
│   ├── public/
│   │   ├── images/
│   │   │   ├── profile.png
│   │   │   ├── VU.jpg
│   │   │   ├── staynest-preview.png
│   │   │   └── velocity-preview.png
│   │   │
│   │   ├── resume/
│   │   │   └── resume.pdf
│   │   │
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── About.jsx
│   │   │   └── Contact.jsx
│   │   │
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

<sub>Note: The repository also contains files from an earlier backend implementation. The current deployed portfolio frontend runs from the `client/` directory.</sub>

---

## 📚 What I Learned

Building this portfolio helped me gain practical experience in:

- Developing reusable React components
- Structuring a frontend application
- Building responsive layouts using custom CSS
- Creating animations with Framer Motion
- Managing assets and public files
- Implementing navigation and interactive UI elements
- Integrating direct email and WhatsApp links
- Creating production builds with Vite
- Deploying a frontend application using Vercel
- Managing projects using Git and GitHub

---

## 👨‍🎓 About Me

**Shantanu Jadhav**

B.Tech — Computer Science & Engineering  
Vishwakarma University, Pune, Maharashtra, India

I'm passionate about Full Stack Development, Data Structures & Algorithms, and building practical applications that solve real-world problems.

Currently focused on improving my development skills, building projects, and preparing for software engineering opportunities.

### Connect With Me

- 📧 Email: [shantanujadhav283@gmail.com](mailto:shantanujadhav283@gmail.com)
- 💻 GitHub: [shantanujadhav6565](https://github.com/shantanujadhav6565)
- 🔗 LinkedIn: [Shantanu Jadhav](https://www.linkedin.com/in/shantanu-jadhav-137634310/)
- 📸 Instagram: [@shantanu_jadhav6565](https://www.instagram.com/shantanu_jadhav6565/)

---

## ⭐ Support

If you find my work interesting, feel free to explore the repositories and leave a ⭐.

<p align="center">
  <strong>Built with passion, consistency, and a love for learning.</strong>
  <br />
  Made by Shantanu Jadhav ❤️
</p>

# 👨‍💻 Shantanu Jadhav — Full Stack Developer Portfolio

<p align="center">
  <img src="https://img.shields.io/badge/Portfolio-Full%20Stack%20Developer-blue?style=for-the-badge" alt="Portfolio">
  <img src="https://img.shields.io/badge/Frontend-React%20%7C%20Vite-61DAFB?style=for-the-badge" alt="Frontend">
  <img src="https://img.shields.io/badge/Backend-Node.js%20%7C%20Express.js-green?style=for-the-badge" alt="Backend">
  <img src="https://img.shields.io/badge/Database-MongoDB%20Atlas-brightgreen?style=for-the-badge" alt="Database">
</p>

<p align="center">
  A modern, responsive and full-stack developer portfolio built using React, Node.js, Express.js and MongoDB.
</p>

<p align="center">
  <a href="https://github.com/shantanujadhav6565">GitHub</a> •
  <a href="https://www.linkedin.com/in/shantanu-jadhav-137634310/">LinkedIn</a>
</p>

---

## 🚀 About The Project

This is my personal **Full Stack Developer Portfolio Website**, developed to showcase my technical skills, projects, education and professional profile.

The website features a modern and responsive user interface along with a functional backend. Visitors can contact me through the contact form, and submitted messages are stored in MongoDB Atlas.

An authenticated admin dashboard allows me to manage received messages and reply directly to visitors through email.

### ✨ Key Features

- 🎨 Modern and professional UI
- 📱 Responsive design
- 👨‍💻 Developer profile and About section
- 🛠️ Technical skills showcase
- 🚀 Projects showcase
- 🎓 Education section
- 📩 Functional contact form
- 🗄️ MongoDB Atlas integration
- 🔐 Secure admin authentication
- 📥 Admin message management
- 👁️ Read / Unread message status
- 🗑️ Delete messages
- 💬 Reply to visitors through email
- 📜 Reply history management
- 🌙 Dark / Light theme
- ⚡ REST API integration

---

## 🛠️ Tech Stack

### Frontend

| Technology | Usage |
|---|---|
| React.js | Component-based UI |
| Vite | Frontend development and build tool |
| JavaScript | Application logic |
| HTML5 | Website structure |
| CSS3 | Custom styling and responsive layouts |
| React Router | Client-side routing |
| Framer Motion | Animations |
| React Icons | UI icons |
| Axios | API communication |

### Backend

| Technology | Usage |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | Admin authentication |
| bcryptjs | Password hashing |
| Nodemailer | Email notifications and replies |
| dotenv | Environment configuration |
| CORS | Cross-origin communication |

### Tools & Services

| Tool | Usage |
|---|---|
| MongoDB Atlas | Cloud database |
| Git | Version control |
| GitHub | Source code management |
| VS Code | Development environment |
| Postman | API testing |

---

## 📂 Project Structure

```text
Shantanu-Portfolio/
│
├── client/
│   ├── public/
│   │   ├── images/
│   │   ├── resume/
│   │   └── favicon.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminDashboard.jsx
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   └── Contact.jsx
│   │   │
│   │   ├── styles/
│   │   │   ├── about.css
│   │   │   ├── adminDashboard.css
│   │   │   ├── contact.css
│   │   │   ├── footer.css
│   │   │   ├── global.css
│   │   │   ├── hero.css
│   │   │   ├── navbar.css
│   │   │   ├── projects.css
│   │   │   ├── responsive.css
│   │   │   └── skills.css
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── adminController.js
│   │   └── contactController.js
│   │
│   ├── middleware/
│   │   └── adminAuth.js
│   │
│   ├── models/
│   │   └── Message.js
│   │
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   └── contactRoutes.js
│   │
│   ├── utils/
│   │   └── sendEmail.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
├── README.md
└── Portfolio_Full_Code.txt
```

---

## 📩 Contact Form

The portfolio includes a functional contact form that allows visitors to send messages directly through the website.

### Contact Form Workflow

```text
Visitor
   |
   v
React Contact Form
   |
   v
Express.js REST API
   |
   v
Contact Controller
   |
   v
MongoDB Atlas
   |
   v
Admin Dashboard
```

### Contact Form Features

- Collects visitor name, email and message.
- Validates submitted information.
- Stores messages in MongoDB Atlas.
- Sends an email notification to the portfolio owner.

---

## 🔐 Admin Dashboard

The admin dashboard provides a centralized interface for managing visitor messages.

### Admin Features

- Secure admin login
- JWT-based authentication
- Protected admin routes
- View all received messages
- View unread and read messages
- Mark messages as read or unread
- Delete messages
- Refresh message list
- Dark / Light theme
- Logout functionality

### 💬 Email Reply Functionality

The admin can reply directly to visitors from the dashboard.

**Reply Workflow:**

```text
Visitor Sends Message
        |
        v
Message Saved in MongoDB
        |
        v
Admin Opens Dashboard
        |
        v
Admin Reads Message
        |
        v
Admin Writes Reply
        |
        v
Nodemailer Sends Email
        |
        v
Reply History Saved in MongoDB
```

Replies are associated with their original messages, allowing the admin to view previous reply history.

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/shantanujadhav6565/Shantanu-Portfolio.git
```

### 2. Navigate to the Project

```bash
cd Shantanu-Portfolio
```

### 3. Backend Setup

Navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server/` directory.

Configure the following environment variables:

```env
PORT=3000
NODE_ENV=development

CLIENT_URL=http://localhost:5173

MONGO_URI=your_mongodb_connection_string

ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD_HASH=your_bcrypt_password_hash

JWT_SECRET=your_secure_jwt_secret

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false

SMTP_USER=your_gmail_address
SMTP_PASS=your_gmail_app_password

EMAIL_TO=your_notification_email
```

**Important:** Replace the placeholder values with your own credentials. Never upload your actual `.env` file to GitHub.

Start the backend server:

```bash
npm run dev
```

Backend API:

```text
http://localhost:3000/api
```

### 4. Frontend Setup

Open another terminal and navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 5. Open the Portfolio

Visit the frontend URL in your browser:

```text
http://localhost:5173
```

Make sure both the frontend and backend servers are running.

---

## 🗄️ Database Structure

This project uses MongoDB Atlas to store contact messages.

### Message Collection

The message model contains information such as:

| Field | Description |
|---|---|
| name | Visitor's name |
| email | Visitor's email address |
| message | Submitted message |
| isRead | Read / unread status |
| replies | Admin reply history |
| createdAt | Message creation timestamp |
| updatedAt | Last update timestamp |

The database is managed using Mongoose models and controllers.

---

## 🔒 Security

Security measures implemented in the project include:

- Password hashing using bcryptjs
- JWT-based admin authentication
- Protected admin API routes
- HTTP-only authentication cookies
- Login rate limiting
- Environment variables for sensitive credentials
- CORS configuration
- Input validation

**Important:** Never commit `.env`, database credentials, Gmail App Passwords or JWT secrets to GitHub.

---

## 📸 Portfolio Sections

The website includes the following sections:

| Section | Description |
|---|---|
| Home | Introduction and developer profile |
| About | Personal and academic introduction |
| Skills | Technical skills |
| Projects | Development projects |
| Contact | Contact form |
| Admin Login | Admin authentication |
| Admin Dashboard | Message management and replies |

---

## 🎯 Future Improvements

- [ ] Deploy frontend and backend
- [ ] Add advanced dashboard analytics
- [ ] Improve contact form validation
- [ ] Add message search and filtering
- [ ] Add automated email templates
- [ ] Improve accessibility
- [ ] Add blog section
- [ ] Add project filtering
- [ ] Improve performance and SEO

---

## 📚 What I Learned

Through this project, I gained practical experience with:

- Building reusable React components
- Creating responsive user interfaces
- Managing React application state
- Implementing client-side routing
- Building REST APIs using Express.js
- Connecting Node.js with MongoDB Atlas
- Designing Mongoose schemas
- Implementing CRUD operations
- Building admin authentication
- Protecting backend routes
- Sending emails using Nodemailer
- Managing environment variables
- Integrating frontend and backend
- Using Git and GitHub for version control

---

## 👨‍💻 About the Developer

### Shantanu Jadhav

**B.Tech Computer Science & Engineering Student**

Vishwakarma University, Pune

Interested in:

- Full Stack Web Development
- MERN Stack Development
- Data Structures and Algorithms
- Software Engineering
- Backend Development
- Database Management
- Artificial Intelligence

### Connect With Me

- **GitHub:** [shantanujadhav6565](https://github.com/shantanujadhav6565)
- **LinkedIn:** [Shantanu Jadhav](https://www.linkedin.com/in/shantanu-jadhav-137634310/)

---

## ⭐ Support

If you find this project interesting, consider giving this repository a ⭐ on GitHub.

---

<p align="center">
  Made with ❤️ by <strong>Shantanu Jadhav</strong>
</p>

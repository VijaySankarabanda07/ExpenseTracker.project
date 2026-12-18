◈ The idea
ExpenseFlow brings your daily spending into one place. Add and manage
transactions, explore spending patterns through charts, and export the
records you need --- with React powering the dashboard, Spring Boot
handling the API, and MySQL storing the data.
✨ What you can do
  Feature                             What it offers
  Dashboard at a glance           Total spending, transaction count,
and active category count

  Expense management              Add, edit, and delete expense
records

  Visual insights                 Category breakdown pie chart and
monthly trend bar chart

  Find it faster                  Filter by category and sort by
newest or oldest

  CSV export                      Download the visible expense
records as expenseflow-report.csv
Helpful feedback                Loading states, success messages,
error alerts, and retry action
Each expense can include a title, amount, category, date, payment mode,
merchant, location, and description.
🧩 Built with
  Part         Technology
  Frontend     React 19, Vite 8, Axios, Recharts, CSS
Backend      Java 25, Spring Boot 4.2, Spring Web MVC
Data layer   Spring Data JPA, Hibernate
Database     MySQL
🏗️ How it fits together
┌──────────────────────────────┐
│       React Dashboard        │
│      localhost:5173          │
└──────────────┬───────────────┘
               │ Axios · REST/JSON
               ▼
┌──────────────────────────────┐
│       Spring Boot API        │
│      localhost:9999          │
│                              │
│  Controller → Service        │
│       → Repository           │
└──────────────┬───────────────┘
               │ Spring Data JPA
               ▼
┌──────────────────────────────┐
│          MySQL               │
│       batch81                │
│    expensetracker81          │
└──────────────────────────────┘
The backend uses a layered structure so each part has a clear
responsibility: the Controller handles requests, the Service contains
business logic, and the Repository works with the database.
📁 Project structure
ExpenseFlow/
├── expensetracker-backend/
│   ├── src/main/java/com/vijay/expensetracker/
│   │   ├── controller/
│   │   ├── model/
│   │   ├── repo/
│   │   ├── service/
│   │   └── ExpensetrackerApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
├── expense-frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── README.md
🔌 API at a glance
Base URL: http://localhost:9999/expense

  Method     Endpoint                       Purpose
  GET      /getexpenses                 Get all expenses
GET      /getexpense/{expenseId}      Get one expense
GET      /getExpense/cat/{category}   Get expenses by category
POST     /create                      Create an expense
PUT      /update/{expenseId}          Update an expense
DELETE   /del/{expenseId}             Delete an expense
GET      /hello                       Check backend connectivity
🚀 Run it locally
Before you start
Make sure you have Java 25, Node.js, and MySQL installed.
1. Prepare the database
Open MySQL and run:
CREATE DATABASE IF NOT EXISTS batch81;
Then open
expensetracker-backend/src/main/resources/application.properties and
configure your own MySQL username and password. The backend is
configured to use port 9999 and Hibernate ddl-auto=update.
server.port=9999
spring.datasource.url=jdbc:mysql://localhost:3306/batch81
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.jpa.hibernate.ddl-auto=update
Keep your real database credentials private. Do not commit passwords
to GitHub.

2. Start the backend
cd expensetracker-backend
.\mvnw.cmd spring-boot:run
Backend address: http://localhost:9999
3. Start the frontend
Open a second terminal:
cd expense-frontend
npm install
npm run dev
Open the local address shown by Vite --- usually
http://localhost:5173.

Make sure the backend is running before using the dashboard.
✅ Quick checks
Run these commands from the relevant project folder:

  Check                       Command
  Backend tests               .\mvnw.cmd test
Frontend lint               npm run lint
Frontend production build   npm run build
🎯 Why this project?
ExpenseFlow is a practical full-stack project demonstrating how a modern
React interface connects to a Spring Boot REST API and persists
information in a relational database. It brings together CRUD
operations, layered backend design, API integration, and data
visualization in one application.

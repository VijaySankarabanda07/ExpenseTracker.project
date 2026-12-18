
# ✨ ExpenseFlow — Personal Finance Manager

\<p align="center">
&#x20; \<strong>Track Smart. Spend Wise. Stay in Control.\</strong>
\</p>

\<p align="center">   A modern full-stack expense management application built to simplify personal finance tracking through interactive dashboards, real-time data management, and insightful visualizations. \</p>

\<p align="center">   ![Java]\([https://img.shields.io/badge/Java-25-orange?style=for-the-badge&logo=openjdk](https://img.shields.io/badge/Java-25-orange?style=for-the-badge\&logo=openjdk))   ![Spring Boot]\([https://img.shields.io/badge/Spring%20Boot-4.2.0-brightgreen?style=for-the-badge&logo=springboot](https://img.shields.io/badge/Spring%20Boot-4.2.0-brightgreen?style=for-the-badge\&logo=springboot))   ![React]\([https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react](https://img.shields.io/badge/React-19-blue?style=for-the-badge\&logo=react))   ![MySQL]\([https://img.shields.io/badge/MySQL-Database-blue?style=for-the-badge&logo=mysql](https://img.shields.io/badge/MySQL-Database-blue?style=for-the-badge\&logo=mysql)) \</p>

---

## 🚀 About the Project

**ExpenseFlow** is a full-stack web application designed to make personal expense management simple, organized, and efficient.

It provides a centralized dashboard where users can record daily expenses, manage transactions, monitor spending patterns, and visualize financial activities through interactive charts.

Built using React for the frontend and Spring Boot for the backend, ExpenseFlow connects directly to a MySQL database for persistent data management.

## 💡 Key Features

| Feature                 | Description                                   |
| ----------------------- | --------------------------------------------- |
| 📊 Smart Dashboard      | Overview of total expenses and transactions   |
| ➕ Expense Management    | Add, edit, and delete expense records         |
| 📈 Visual Analytics     | Interactive pie and bar charts                |
| 🔍 Category Filtering   | Filter expenses by category                   |
| ↕️ Sorting              | Sort transactions by date                     |
| 📅 Monthly Tracking     | Understand monthly spending patterns          |
| 📁 CSV Export           | Export expense reports                        |
| 🔄 Database Integration | Persistent storage using MySQL                |
| ⚡ Error Handling        | Loading indicators, alerts, and retry support |

## 🛠️ Technology Stack

**Frontend**

- React 19
- Vite 8
- Axios
- Recharts
- CSS

**Backend**

- Java 25
- Spring Boot 4.2.0
- Spring Data JPA
- Hibernate
- Maven
- REST APIs

**Database**

- MySQL
- MySQL Workbench

## 🏗️ System Architecture

ExpenseFlow follows a layered architecture that separates the user interface, business logic, and database operations.

```text
          USER
           |
           ▼
    REACT FRONTEND
      (Vite + CSS)
           |
           ▼
       AXIOS API
           |
           ▼
    SPRING BOOT API
           |
           ▼
     REST CONTROLLER
           |
           ▼
        SERVICE
           |
           ▼
      REPOSITORY
           |
           ▼
      MYSQL DATABASE
```

## 📂 Project Structure

```text
ExpenseFlow/
│
├── expense-frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── expense-backend/
│   ├── src/main/java/
│   │   └── ...
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
└── README.md
```

## 🗄️ Database Design

**Database:** `batch81`

**Table:** `expensetracker81`

| Column       | Data Type          |
| ------------ | ------------------ |
| expenseId    | Long (Primary Key) |
| title        | String             |
| amount       | BigDecimal         |
| category     | String             |
| expenseDate  | LocalDate          |
| paymentMode  | String             |
| description  | String             |
| location     | String             |
| merchantName | String             |

## 🔗 REST API Endpoints

**Base URL:** `http://localhost:9999/expense`

| HTTP Method | Endpoint                     | Operation                  |
| ----------- | ---------------------------- | -------------------------- |
| GET         | `/getexpenses`               | Retrieve all expenses      |
| GET         | `/getexpense/{expenseId}`    | Retrieve expense by ID     |
| GET         | `/getExpense/cat/{category}` | Filter by category         |
| POST        | `/create`                    | Add a new expense          |
| PUT         | `/update/{expenseId}`        | Update expense             |
| DELETE      | `/del/{expenseId}`           | Delete expense             |
| GET         | `/hello`                     | Check backend connectivity |

## ⚙️ Getting Started

Follow these steps to run ExpenseFlow locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd ExpenseFlow
```

### 2. Database Setup

Open MySQL Workbench and execute:

```sql
CREATE DATABASE batch81;
```

Configure your database credentials in the backend's `application.properties` file.

```properties
server.port=9999

spring.datasource.url=jdbc:mysql://localhost:3306/batch81
spring.datasource.username=your_username
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

### 3. Run the Backend

Navigate to the backend folder:

```bash
cd expense-backend
```

Run the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:9999`

### 4. Run the Frontend

Open another terminal:

```bash
cd expense-frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

**Important:** Start the MySQL database and Spring Boot backend before using the frontend dashboard.

## 📊 Application Highlights

- Clean and organized dashboard interface.
- Interactive financial data visualization.
- REST API-based frontend and backend communication.
- MySQL-powered persistent data storage.
- Modular backend architecture.
- Responsive expense management workflow.

## 🔮 Future Enhancements

- User authentication and authorization.
- Monthly budget planning.
- Income and expense comparison.
- Downloadable PDF financial reports.
- Advanced financial analytics.
- Personalized spending insights.

## 👨‍💻 Developer

**Project Name:** ExpenseFlow – Personal Finance Manager

**Project Type:** Full Stack Web Application

**Domain:** Financial Management

**Developed Using:** Java Full Stack Technologies

---

\<p align="center">
&#x20; \<strong>💙 ExpenseFlow — Make Every Expense Count.\</strong>
\</p>

\<p align="center">
&#x20; ⭐ If you find this project interesting, consider giving it a star!
\</p>

# 💰 Expense Tracker

A full-stack Expense Tracker application built using **Java, Spring Boot, REST APIs, JavaScript, and Axios**. The project helps users manage daily expenses by providing functionality to create, retrieve, update, delete, and filter expense records.

## ✨ Key Features

- ➕ **Add Expenses** – Create new expense records.
- 📋 **View Expenses** – Retrieve all recorded expenses.
- 🔍 **Search by ID** – Retrieve a specific expense.
- 🏷️ **Filter by Category** – View expenses belonging to a specific category.
- ✏️ **Update Expenses** – Modify existing expense records.
- 🗑️ **Delete Expenses** – Remove unwanted records.
- 🔗 **API Integration** – Connect the frontend and backend using Axios.
- 🌐 **CORS Support** – Allow communication between the local frontend and backend.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java | Backend programming language |
| Spring Boot | Backend application framework |
| Spring Web | REST API development |
| REST APIs | Communication between frontend and backend |
| JavaScript | Frontend API integration |
| Axios | HTTP requests |

## 🏗️ Application Architecture

```text
Frontend
   |
   | Axios HTTP Requests
   v
Spring Boot REST Controller
   |
   v
Service Layer
   |
   v
Expense Model
```

## 📂 Backend Package Structure

```text
com.gopi.expensetracker
├── controller
│   └── ExpenseController.java
├── service
│   └── ExpenseTrackerService.java
└── model
    └── ExpenseTracker.java
```

## 🔗 REST API Endpoints

**Base URL:** `http://localhost:9121`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/expense/create` | Create an expense |
| GET | `/expense/getExpenses` | Get all expenses |
| GET | `/expense/getExpense/{expenseId}` | Get expense by ID |
| GET | `/expense/getExpense/cat/{category}` | Filter by category |
| PUT | `/expense/update/{expenseId}` | Update an expense |
| DELETE | `/expense/del/{expenseId}` | Delete an expense |
| GET | `/expense/hello` | Check controller response |

## 🚀 Getting Started

### Prerequisites

- Java JDK compatible with the project's Spring Boot version
- Maven or Gradle, depending on the project configuration
- Node.js and npm

### Backend Setup

1. Clone the GitHub repository.
2. Open the backend project in IntelliJ IDEA, Eclipse, or your preferred IDE.
3. Install the project dependencies using its build tool.
4. Run the Spring Boot application.
5. Ensure the backend is running at `http://localhost:9121`.

### Frontend Setup

1. Open the frontend project folder.
2. Install dependencies.

```bash
npm install
```

3. Start the development server using the script configured in `package.json`. For a Vite project, this is typically

```bash
npm run dev
```

4. Open `http://localhost:5173` if the frontend is configured for that port.

## 📡 Testing the API

Use Postman or a browser to test GET endpoints.

**Get all expenses**

```http
GET http://localhost:9121/expense/getExpenses
```

**Get expense by ID**

```http
GET http://localhost:9121/expense/getExpense/5
```

**Filter by category**

```http
GET http://localhost:9121/expense/getExpense/cat/Food
```

## 🔄 Axios Integration

The frontend communicates with the backend through Axios.

```javascript
import axios from "axios";

const BASE_URL = "http://localhost:9121";

export const createExpense = (expense) =>
  axios.post(`${BASE_URL}/expense/create`, expense);

export const getExpenses = () =>
  axios.get(`${BASE_URL}/expense/getExpenses`);

export const updateExpense = (expenseId, expense) =>
  axios.put(`${BASE_URL}/expense/update/${expenseId}`, expense);
```

## 🌐 Local Configuration

| Component | URL |
|---|---|
| Backend | `http://localhost:9121` |
| Frontend | `http://localhost:5173` |

The backend currently allows requests from `http://localhost:5173` through the `@CrossOrigin` annotation.

## 📚 Learning Outcomes

- Spring Boot application development
- RESTful API design
- CRUD operations
- Dependency injection using `@Autowired`
- Controller and service layer architecture
- Request body and path variable handling
- Frontend and backend communication
- HTTP requests using Axios
- Cross-Origin Resource Sharing (CORS)

## 🔮 Future Improvements

- User authentication and authorization
- Monthly expense reports
- Budget tracking
- Expense charts and dashboards
- Input validation and centralized exception handling
- Automated API tests

## 👨‍💻 Author

**Gopi**

Developed as a project to practice full-stack development and REST API integration.

## ⭐ Support

If you find this project useful, consider giving the repository a star.

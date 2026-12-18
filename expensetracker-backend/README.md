# ExpenseFlow Backend — Spring Boot REST API

The backend service for **ExpenseFlow**, built with **Spring Boot 4.2.0**, **Java 25**, **Spring Data JPA**, and **MySQL**. It exposes REST endpoints for full expense CRUD operations and persists records in the `expensetracker81` table.

---

## Layered Architecture

| Layer | File | Responsibility |
| :--- | :--- | :--- |
| **Application** | `ExpensetrackerApplication.java` | Spring Boot entry point |
| **Model** | `model/ExpenseTracker.java` | JPA entity mapped to `expensetracker81` |
| **Repository** | `repo/ExpenseTrackerRepo.java` | `JpaRepository` + `findByCategory` query |
| **Service** | `service/ExpenseTrackerService.java` & `ExpenseTrackerServiceImpl.java` | Business logic and `404` handling for missing IDs |
| **Controller** | `controller/ExpenseController.java` | REST endpoints under `/expense` with CORS enabled |

---

## Entity Schema (`expensetracker81`)

| Field | Java Type | Notes |
| :--- | :--- | :--- |
| `expenseId` | `Long` | Primary key (`IDENTITY` auto-increment) |
| `title` | `String` | Expense title |
| `amount` | `BigDecimal` | Exact monetary amount |
| `category` | `String` | Expense category |
| `expenseDate` | `LocalDate` | Date in `YYYY-MM-DD` format |
| `paymentMode` | `String` | Payment method (`Cash`, `Card`, `UPI`, `Bank Transfer`) |
| `description` | `String` | Optional notes |
| `location` | `String` | Optional location |
| `merchantName` | `String` | Optional merchant/vendor name |

---

## API Endpoints

Base URL: `http://localhost:9999/expense`

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/getexpenses` | List all expenses |
| `GET` | `/getexpense/{expenseId}` | Get one expense by ID |
| `GET` | `/getExpense/cat/{category}` | Filter expenses by category |
| `POST` | `/create` | Create a new expense |
| `PUT` | `/update/{expenseId}` | Update an existing expense |
| `DELETE` | `/del/{expenseId}` | Delete an expense by ID |
| `GET` | `/hello` | Simple connectivity check |

---

## Configuration & Running Locally

1. Ensure MySQL is running on `localhost:3306` and create the schema:
   ```sql
   CREATE DATABASE IF NOT EXISTS batch81;
   ```
2. Verify `src/main/resources/application.properties`:
   ```properties
   spring.application.name=expensetracker
   server.port=9999
   spring.datasource.url=jdbc:mysql://localhost:3306/batch81
   spring.datasource.username=your_mysql_username
   spring.datasource.password=your_mysql_password
   spring.jpa.hibernate.ddl-auto=update
   ```
3. Run the application:
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```
4. Run tests:
   ```powershell
   .\mvnw.cmd test
   ```

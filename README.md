# Expense Splitter

A full-stack bill-splitting app (Splitwise-like) built with **Spring Boot** and **React**.

## Features
- Create groups with multiple members
- Add shared expenses (who paid, who owes)
- Flexible split — choose which members share each expense
- Real-time balance calculation (who owes whom)
- Per-group expense history

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 3, Spring Data JPA, H2 |
| Frontend | React 18, Vite, Axios, React Router |
| Language | Java 17, JavaScript (ESM) |

## Getting Started

### Backend
```bash
cd backend
./mvnw spring-boot:run
# Runs on http://localhost:8082
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5175
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/groups` | List all groups |
| POST | `/api/groups` | Create a group |
| DELETE | `/api/groups/{id}` | Delete a group |
| GET | `/api/groups/{id}/expenses` | Group expense list |
| POST | `/api/expenses` | Add an expense |
| DELETE | `/api/expenses/{id}` | Remove an expense |
| GET | `/api/groups/{id}/balances` | Net balances per member |

## Author
Rethesh Munnangi — [GitHub](https://github.com/retheshmunnangi24)

Created: January 17, 2022

# 📚 BookShelf — Book Manager Application

A full-stack web application for managing a library of books.  
**Frontend:** Angular 17 | **Backend:** ASP.NET Core 8 (C#)

---

## 📁 Project Structure

```
book-manager/
├── backend/                  ← ASP.NET Core Web API
│   ├── Controllers/
│   │   └── BooksController.cs
│   ├── Models/
│   │   └── Book.cs
│   ├── Program.cs
│   ├── appsettings.json
│   └── BookManagerAPI.csproj
│
└── frontend/                 ← Angular Application
    ├── src/
    │   ├── app/
    │   │   ├── models/
    │   │   │   └── book.model.ts
    │   │   ├── services/
    │   │   │   └── book.service.ts
    │   │   ├── app.component.ts
    │   │   ├── app.component.html
    │   │   ├── app.component.css
    │   │   └── app.module.ts
    │   ├── main.ts
    │   ├── index.html
    │   └── styles.css
    ├── angular.json
    ├── package.json
    └── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) (v18 or later)
- [Angular CLI](https://angular.io/cli): `npm install -g @angular/cli`

---

## 🔧 Running the Backend (ASP.NET Core)

```bash
# Navigate to backend directory
cd backend

# Restore packages and run
dotnet run
```

The API will start at: **http://localhost:5000**  
Swagger UI available at: **http://localhost:5000/swagger**

### API Endpoints

| Method | Endpoint         | Description          |
|--------|------------------|----------------------|
| GET    | /api/books       | Get all books        |
| GET    | /api/books/{id}  | Get a book by ID     |
| POST   | /api/books       | Create a new book    |
| PUT    | /api/books/{id}  | Update a book by ID  |
| DELETE | /api/books/{id}  | Delete a book by ID  |

### Book Model

```json
{
  "id": 1,
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0743273565",
  "publicationDate": "1925-04-10T00:00:00"
}
```

---

## 🎨 Running the Frontend (Angular)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
ng serve
```

The app will be available at: **http://localhost:4200**

> ⚠️ Make sure the backend is running before starting the frontend.

---

## ✨ Features

- **View Books** — Displays all books in a clean, responsive table
- **Add Book** — Form with fields for Title, Author, ISBN, and Publication Date
- **Edit Book** — Pre-filled form to update any existing book
- **Delete Book** — Confirmation dialog before removing a book
- **Notifications** — Toast messages for success and error states
- **Empty State** — Friendly prompt when no books exist
- **Responsive Design** — Works on mobile and desktop

---

## 🛠 Technologies Used

| Layer     | Technology            |
|-----------|-----------------------|
| Frontend  | Angular 17, TypeScript|
| Styling   | CSS3, Google Fonts    |
| Backend   | ASP.NET Core 8, C#    |
| API       | RESTful HTTP API      |
| Storage   | In-memory List (C#)   |
| API Docs  | Swagger / OpenAPI     |

---

## 📝 Notes

- The backend uses an **in-memory list** — data resets on server restart (as per assignment requirements).
- CORS is configured to allow requests from `http://localhost:4200`.
- Three sample books are pre-loaded on startup.

# 📄 PDF Assignment

A **.NET 9 Web API** + **Angular 15 frontend** application that generates **PDF job offer letters** styled with Bootstrap-like cards.

---

## ✨ Features
- 🔹 **.NET 9 Web API** backend
- 🔹 **Angular 15 frontend**
- 🔹 PDF generation using **PdfSharpCore** and **HtmlRenderer**
- 🔹 Styled PDFs with Bootstrap card look
- 🔹 CORS enabled for API ↔ Frontend communication
- 🔹 Swagger/OpenAPI support for API testing

---

## 🛠️ Tech Stack
- **Backend:** .NET 9, ASP.NET Core Web API  
- **Frontend:** Angular 15  
- **PDF Library:** PdfSharpCore + TheArtOfDev.HtmlRenderer.PdfSharp  
- **Other:** Bootstrap (for preview styling)  

---

## 📂 Project Structure
PDF-Assignment/
│
├── PDF-Assignment.Server/ # .NET 9 Web API
│ ├── Controllers/ # API controllers
│ ├── Models/ # Request
│ └── Program.cs # Startup configuration
│
├── pdf-assignment.client/ # Angular frontend
│ ├── src/ # Angular source code
│ ├── angular.json # Angular config
│ └── package.json # Dependencies
│
└── README.md # Project documentation

## ⚡ Getting Started

### 1️⃣ Backend (ASP.NET Core Web API)
```bash
cd PDF-Assignment.Server
dotnet restore
dotnet run

cd pdf-assignment.client
npm install
npm start

### API

POST /api/pdfgeneration/generateofferletter

{
  "candidateName": "John Doe",
  "positionTitle": "Software Engineer",
  "companyName": "ABC Tech",
  "startDate": "2025-10-01",
  "salary": "100,000 USD",
  "schedule": "Full-time"
}
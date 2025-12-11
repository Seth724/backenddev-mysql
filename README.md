# Intern Management API

A simple **Node.js + Express + TypeORM + MySQL** CRUD API for managing
intern records.

------------------------------------------------------------------------

## 🚀 Features

-   Create an intern\
-   Retrieve all interns\
-   Retrieve intern by ID\
-   Update intern\
-   Delete intern\
-   Delete all interns\
-   MySQL database integration\
-   TypeORM for ORM-based database handling\
-   Express.js routing architecture

------------------------------------------------------------------------

## 📂 Project Structure

    project-root/
    │── src/
    │   ├── controllers/
    │   ├── routes/
    │   ├── repositories/
    │   ├── definitions/
    │   ├── db/
    │   ├── app.ts
    │   └── server.ts
    │── package.json
    │── tsconfig.json
    │── README.md

------------------------------------------------------------------------

## 🛠️ Installation

### 1. Clone the repo

``` bash
git clone https://github.com/Seth724/backenddev-mysql/
cd backenddev-mysql
```

### 2. Install dependencies

``` bash
npm install
```

------------------------------------------------------------------------

## ⚙️ Environment Variables

Create a `.env` file:

    DB_HOST=localhost
    DB_PORT=3306
    DB_USERNAME=root
    DB_PASSWORD=yourpassword
    DB_NAME=interns_db
    PORT=5000

------------------------------------------------------------------------

## 🗄️ Database Setup

Run the following SQL to create the table:

``` sql
CREATE TABLE interns (
  Intern_ID INT AUTO_INCREMENT PRIMARY KEY,
  FirstName VARCHAR(255),
  LastName VARCHAR(255),
  Address VARCHAR(255),
  University VARCHAR(255)
);
```

------------------------------------------------------------------------

## ▶️ Running the Server

``` bash
npm run dev
```

Server runs at:

    http://localhost:5000

------------------------------------------------------------------------

## 📌 API Endpoints (Postman Testing)

### ➤ **Add Intern**

**POST** `/add-intern`\
Body (JSON):

``` json
{
  "FirstName": "John",
  "LastName": "Doe",
  "Address": "Colombo",
  "University": "UoM"
}
```

### ➤ **Get All Interns**

**GET** `/get-interns`

### ➤ **Get Intern By ID**

**GET** `/get-intern/1`

### ➤ **Update Intern**

**PUT** `/update-intern/1`

``` json
{
  "Intern_ID": 1,
  "FirstName": "Updated",
  "LastName": "Name",
  "Address": "Updated Address",
  "University": "Updated Uni"
}
```

### ➤ **Delete Intern**

**DELETE** `/delete-intern/1`

### ➤ **Delete All Interns**

**DELETE** `/delete-interns`

------------------------------------------------------------------------

## 🧪 Testing with Postman

Import the endpoints manually using the URLs above.

------------------------------------------------------------------------

## 🤝 Contributing

Pull requests are welcome!

------------------------------------------------------------------------

## 📜 License

MIT License

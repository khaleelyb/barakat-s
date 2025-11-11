# Barakat Store - API

This is the backend API for the Barakat Store application, built with Node.js, Express, and MongoDB (using Mongoose).

## Features

- RESTful API for managing products.
- Full CRUD (Create, Read, Update, Delete) functionality for products.

## Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB (local instance or a cloud service like MongoDB Atlas)

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd barakat-store-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root of the project and add the following variables:

```
PORT=5000
MONGO_URI=<your_mongodb_connection_string>
```

Replace `<your_mongodb_connection_string>` with your actual MongoDB connection URI.

### 4. Seed the Database (Optional)

The project includes seed data that matches the frontend. To populate your database with this initial data, run:

```bash
npm run data:import
```

To destroy all data in the collections, run:

```bash
npm run data:destroy
```

### 5. Start the Server

To start the server in development mode (with hot-reloading via nodemon):

```bash
npm run server
```

For production:
```bash
npm start
```

The API will be running on `http://localhost:5000` (or the port you specified in your `.env` file).

## API Endpoints

### Products

- `GET /api/products`: Get all products.
- `GET /api/products/:id`: Get a single product by ID.
- `POST /api/products`: Create a new product.
- `PUT /api/products/:id`: Update a product.
- `DELETE /api/products/:id`: Delete a product.

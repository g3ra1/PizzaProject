Papa's Pizzeria - API endpoints
These are the backend API endpoints written in server.js and used by the frontend(app.js).

SYSTEM REQUIREMENTS
Runtime Environment: Node.js (v18.x or higher) + npm
Database: SQLite (Serverless, runs out of the local dev.db file)
Operating System: Windows, macOS, or Linux
Browser: Any modern web browser (Chrome, Firefox, Edge, Safari)

express: Web framework for routing and handling requests.
@prisma/client: Query builder used to interact with the database.
prisma (Dev dependency): CLI tool for migrations and database management.

QUICK START GUIDE:
Install dependencies: npm Install
Run database migrations: npx prisma migrate dev --name init
Start the server: node server.js
Open the application: Navigate to http://localhost:3000 in your browser.

1. Menu management (CRUD)
    GET /api/menu
    This lists all available items on the homepage.
    An array of pizza objects:
    [
    {
        "id": 1,
        "name": "Margherita",
        "description": "Tomato sauce, mozzarella, basil",
        "price": 2500,
        "category": "pizza",
        "isAvailable": true
    }
    ]

    POST /api/menu
    Adds new items(pizza and dessert to the database from the admin form).
    Request body (data to send):
    {
    "name": "Hawaii",
    "description": "Tomato sauce, ham, pineapple",
    "price": 2900,
    "category": "pizza"
    }

    PUT /api/menu/:id
    Updates the price or availability of an existing item based on its ID (used in the admin panel).
    Request body:
    {
    "price": 3100,
    "isAvailable": true
    }

    DELETE /api/menu/:id
    Permanently deletes an item from the database (triggered by the delete button on the admin page).

2. Order management
    POST /api/orders
    Saves the customer's details and cart items into the dev.db database when they check out.
    Request body:
    {
    "customerName": "John Doe",
    "address": "12 Kiraly Street, Pecs",
    "phone": "06301234567",
    "items": ["Margherita (2500 Ft)", "Coca-Cola (500 Ft)"],
    "totalPrice": 3000
    }

    Returns the success status and the generated order ID:
    {
    "success": true,
    "orderId": 1
    }

3. Error handling
    If something goes wrong, the server returns these standard HTTP status codes:
    -400: Sent back if any required fields are missing during POST requests.
    -500: Send back if a database error occurs while running Prisma.

SYSTEM REQUIREMENTS
Runtime Environment: Node.js (v18.x or higher) + npm
Database: SQLite (Serverless, runs out of the local dev.db file)
Operating System: Windows, macOS, or Linux
Browser: Any modern web browser (Chrome, Firefox, Edge, Safari)

express: Web framework for routing and handling requests.
@prisma/client: Query builder used to interact with the database.
prisma (Dev dependency): CLI tool for migrations and database management.

QUICK START GUIDE:
Install dependencies: npm Install
Run database migrations: npx prisma migrate dev --name init
Start the server: node server.js
Open the application: Navigate to http://localhost:3000 in your browser.
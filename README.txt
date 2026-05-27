Papa's Pizzeria - API endpoints
These are the backend API endpoints written in server.js and used by the frontend(app.js).

SYSTEM REQUIREMENTS
Runtime Environment: Node.js (v18.x or higher) + npm
Database: SQLite (Serverless, runs out of the local dev.db file)
Operating System: Windows, macOS, or Linux
Browser: Any modern web browser (Chrome, Firefox, Edge, Safari)

Dependencies required:
express: Web framework for routing and handling requests.
@prisma/client: Query builder used to interact with the database.
prisma (Dev dependency): CLI tool for migrations and database management.

QUICK START GUIDE:
1. Install Dependencies: npm install
2. Enviromental variables setup (.env):
    1. Create a file named `.env` in the root directory of the project.
    2. Copy and paste the following configuration (for Prisma/SQLite):
    DATABASE_URL="file:./dev.db"
    PORT=3000
    3. Save the file before starting the server.
3. Initialize the Database: npx prisma migrate dev --name init
4. Generate Prisma Client: npx prisma generate
5. Seed the Database: npx prisma db seed
6. Start the Application: node server.js

1. Menu management (CRUD)
    GET /api/menu
    This lists all available items on the homepage.
    An array of pizza objects:
    [
    {
        "id": 1,
        "name": "Margherita",
        "description": "Tomato sauce, mozzarella, basil",
        "price": 2490,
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
    "items": ["Margherita (2500 Ft)"],
    "totalPrice": 2490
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

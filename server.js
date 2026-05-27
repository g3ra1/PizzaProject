import express from 'express';
import { PrismaClient } from '@prisma/client';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const prisma = new PrismaClient();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

//1. Adding new items (CREATE)
app.post('/api/menu', async (req, res) => {
    const { name, description, price, category } = req.body;
    
    // Server-side validation
    if (!name || !description || !price || !category) {
        return res.status(400).json({ error: "All fields are required!" });
    }

    try {
        const newPizza = await prisma.pizza.create({
            data: { 
                name, 
                description, 
                price: parseInt(price),
                category 
            }
        });
        res.json(newPizza);
    } catch (error) {
        console.error("Server error during saving:", error);
        res.status(500).json({ error: "Could not save item in database." });
    }
});
//2. Menu query (Inviting frontend when loaded)
app.get('/api/menu', async (req, res) => {
    try {
        const menu = await prisma.pizza.findMany({
            where: { isAvailable: true }
        });
        res.json(menu);
    } catch (error) {
        res.status(500).json({ error: "Could not load menu" });
    }
});

//3. Submitting new order
app.post('/api/orders', async (req, res) => {
    const { customerName, address, phone, items, totalPrice } = req.body;
    
    if (!customerName || !address || !phone || !items || items.length === 0) {
        return res.status(400).json({ error: "All fields are required!" });
    }

    try {
        const newOrder = await prisma.order.create({
            data: {
                customerName,
                address,
                phone,
                items: JSON.stringify(items),
                totalPrice
            }
        });
        res.json({ success: true, orderId: newOrder.id });
    } catch (error) {
        res.status(500).json({ error: "An error occured during order submitting" });
    }
});

//4. Items deletion from menu (Delete)
app.delete('/api/menu/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.pizza.delete({
            where: { id: parseInt(id) }
        });
        res.json({ success: true, message: "Item deleted." });
    } catch (error) {
        res.status(500).json({ error: "An error occured during deletion." });
    }
});

//5. Item price and igredient update (Update)
app.put('/api/menu/:id', async (req, res) => {
    const { id } = req.params;
    const { price, isAvailable } = req.body;
    try {
        const updated = await prisma.pizza.update({
            where: { id: parseInt(id) },
            data: { price, isAvailable }
        });
        res.json({ success: true, updated });
    } catch (error) {
        res.status(500).json({ error: "An error occured during the update." });
    }
});
//6. Starting the server on port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n Papa's Pizzeria started successfully!`);
    console.log(` Open in browser: http://localhost:${PORT}\n`);
});
import express from 'express';
import { connectDB } from './config/config.js';
import productRoutes from './routes/product.route.js';
import cors from 'cors';
import path from 'path';

const app = express();


app.use(cors())

const __dirname = path.resolve();
// Middleware
app.use(express.json());



// Error-handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong', error: err.message });
});

app.use('/api/products', productRoutes);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, '/frontend/dist')))
    // We use /.*/ to match "anything" without triggering the syntax error
    app.get(/.*/, (req, res) => {
        res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'))
    });
}
// Start server only after DB connection
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await connectDB(); // Ensure DB is connected
        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to connect to the database:', error);
        process.exit(1); // Exit if DB connection fails
    }
}

startServer();
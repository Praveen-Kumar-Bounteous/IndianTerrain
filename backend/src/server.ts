import app from "./app.js";

import dotenv from 'dotenv';
import { prisma } from "./config/prisma.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
    try{
        await prisma.$connect();
        console.log('Database successfully connected');

        app.listen(PORT, () => {
            console.log(`Backend Server running on PORT: ${PORT}`);
        });
    } catch(error){
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
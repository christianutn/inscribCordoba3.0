import 'reflect-metadata';
import express from 'express';
import '../container'; // Import DI container
import { routes } from './routes';
import { errorHandler } from './middlewares/errorHandler';


const app = express();

app.use(express.json());

// Routes
app.use('/api', routes);

// Global Error Handler (must be last)
app.use(errorHandler);

export { app };

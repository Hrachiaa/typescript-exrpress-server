import dotenv from 'dotenv';
import express, { Request, Response, NextFunction } from 'express';
import userRoutes from './routes/userRoutes';
import questionRoutes from './routes/questionRoutes';
import errorMiddleware from './middlewares/error';

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

app.use('/users/', userRoutes);
app.use('/', questionRoutes);

app.use(errorMiddleware);

app.listen(PORT, () => console.log(`Server is working on PORT ${PORT}`));

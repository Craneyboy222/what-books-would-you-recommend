import express from 'express';
import morgan from 'morgan';
import compression from 'compression';
import helmet from 'helmet';
import cors from 'cors';
import apiRoutes from './routes/api';
import { errorHandler } from './middleware/errorHandler';
import rateLimit from './middleware/rateLimit';

const app = express();

// Middleware
app.use(morgan('dev'));
app.use(compression());
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimit);

// Routes
app.use('/api', apiRoutes);

// Error Handling
app.use(errorHandler);

export default app;
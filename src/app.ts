import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { allRoutes } from './router';
import { notFound } from './middlweare/notFound';
import { globalErrorHandler } from './middlweare/globalErrorHandler';

const app: Application = express();

// parsers
app.use(express.json());
app.use(cors());

// application routes
 app.use('/api/v1', allRoutes); 


app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Edu-Hub !');
});

app.use(notFound)
app.use(globalErrorHandler)

export default app;
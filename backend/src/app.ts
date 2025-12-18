import cors from 'cors';
import express from 'express';
import { requestLogger } from './middleware/requestLogger';
import contactsRouter from './routes/contacts';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/contacts', contactsRouter);

app.use(errorHandler);

export default app;

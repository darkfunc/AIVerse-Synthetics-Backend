import express, { Application } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { authRouter } from './routes/auth.routes';
import { imageRouter } from './routes/image.routes';
import { textRouter } from './routes/texts.routes';
import path from 'path';
import { prisma } from './config/config';

dotenv.config();

const app: Application = express();
const PORT: number = parseInt(process.env.PORT || '8080');
const OPENAI_API_KEY: string = process.env.OPENAI_API_KEY || '';
const JWT_SECRET: string = process.env.JWT_SECRET || '';

// Middleware Initialization
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/public', express.static(path.join(__dirname, 'public/download')));

// Routes Initialization
app.use('/auth/', authRouter);
app.use('/user/images/', imageRouter);
app.use('/user/texts/', textRouter);

const main = async () => {
  // Check if OPENAI_API_KEY is missing
  if (!OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is missing!');
  }
  // Check if JWT_SECRET is missing
  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is missing!');
  }
};

main();

async () => {
  try {
    // Gracefully disconnect from the Prisma Client
    await prisma.$disconnect();
    console.log('Prisma disconnected.');
    process.exit(0);
  } catch (err: any) {
    console.error('Error disconnecting Prisma:', err.message);
    process.exit(1);
  }
};

app.listen(PORT, () =>
  console.log(
    `\n-- server is listening to port:${PORT}\n\thttp://localhost:${PORT}\n`,
  ),
);

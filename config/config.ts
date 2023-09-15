import { OpenAI } from 'openai';
import { PrismaClient } from '@prisma/client';

// Initialize a PrismaClient instance
const prisma: PrismaClient = new PrismaClient();

// Initialize an OpenAI instance with the API key from the env
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export { openai, prisma };

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { routes } from "./routes/routes.js"
import { prisma } from "./config/prisma.js";
import { fileURLToPath } from "node:url"
import path, { dirname } from "node:path"
import Response from "./schemas/response.js";

dotenv.config();

const app = express();
const _port = process.env.PORT || 8080;
const __dirname = dirname(fileURLToPath(import.meta.url).split("controllers").join("").trim())

//MiddleWares

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(routes)
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'], 
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

app.use('/api/v1/downloads/', express.static(path.join(__dirname, 'downloads')))

app.get("/", (req, res) => {
  return res.status(200).json(Response(200, "congrats! api is working.", []))
})

async function main() {
  if (!process.env.JWT_SECRET) {
    throw new Error('jwt secret not found, add it to .env file')
  }
  if (!process.env.DATABASE_URL) {
    throw new Error('database path not found, add it to .env file')
  }
  if (!process.env.OPENAI_KEY) {
    throw new Error('openai api key not found, add it to .env file')
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (err) => {
    await prisma.$disconnect();
    console.error(err);
    process.exit(1);
  });

app.listen(_port, () => {
  console.log(`App is listening to port: ${_port}`);
});


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {routes} from "./routes/routes.js"
import { prisma } from "./config/prisma.js";
import { generateImage } from "./controllers/imageController.js";

dotenv.config();

const app = express();
const _port = process.env.PORT || 8080;


//MiddleWares

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(routes)
app.use(cors())

async function main() {
  if(!process.env.JWT_SECRET){
    throw new Error('jwt secret not found, add it to .env file')
  }
  if(!process.env.DATABASE_URL){
    throw new Error('database path not found, add it to .env file')
  }
  if(!process.env.OPENAI_KEY){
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


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import {routes} from "./routes/routes.js"
import { Login, createUser, deleteAllUsers, deleteMe, getDetails } from "./controllers/userController.js";

dotenv.config();

const app = express();
const _port = process.env.PORT || 8080;
const prisma = new PrismaClient();

//MiddleWares

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(routes)

async function main() {
  
  // console.log( await prisma.users.findMany())
  // createUser()
  // deleteMe()
  // deleteAllUsers()
  // getDetails()
  // Login()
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

export{prisma}
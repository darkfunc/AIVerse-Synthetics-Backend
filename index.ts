import express, { Application, Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import cors from "cors";
import { authRouter } from "./routes/auth.routes";
import { imageRouter } from "./routes/image.routes";
import { textRouter } from "./routes/texts.routes";
import { PrismaClient } from "@prisma/client";
import path from "path";

dotenv.config();

const app: Application = express();
const PORT: number = parseInt(process.env.PORT || "8080");
const OPENAI_API_KEY: string = process.env.OPENAI_API_KEY || "";
const JWT_SECRET: string = process.env.JWT_SECRET || "";

// Middleware Setup
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/public", express.static(path.join(__dirname, "public/download")));

// Routes Setup
app.use("/auth/", authRouter);
app.use("/user/images/", imageRouter);
app.use("/user/texts/", textRouter);

const prisma = new PrismaClient();

const main = async () => {
  if (!OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing!");
  }
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing!");
  }
  try {
    await prisma.$connect();
    app.listen(PORT, () =>
      console.log(
        `\n-- server is listening to port:${PORT}\n\thttp://localhost:${PORT}\n`
      )
    );
    process.exit(0)
  } catch (err:any) {
    console.error(err.message);
    process.exit(1);
  }
};

main();

(async() => {
  try {
    await prisma.$disconnect();
    console.log("Prisma disconnected.");
    process.exit(0);
  } catch (error) {
    console.error("Error disconnecting Prisma:", error);
    process.exit(1);
  }
})

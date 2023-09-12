import express, { Application } from "express"
import dotenv from "dotenv"
import cors from "cors"
import { authRouter } from "./routes/auth.routes"
import { imageRouter } from "./routes/image.routes"
import { textRouter } from "./routes/texts.routes"
import { prisma } from "./config/config"
import path from "path"


dotenv.config()

const app: Application = express()
const PORT: Number = parseInt(process.env.PORT || "8080")
const OPENAI_API_KEY: String = process.env.OPENAI_API_KEY || ""
const JWT_SECRET: String = process.env.JWT_SECRET || ""


// Middleware Setup

app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use("/public", express.static(path.join(__dirname, "public/download")))

// Routes Setup

app.use("/auth/", authRouter)
app.use("/user/images/", imageRouter)
app.use("/user/texts/", textRouter)

const main: Function = async () => {
  if (!OPENAI_API_KEY) {
    throw new Error("OPENAI_KEY is missing!")
  }
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing!")
  }
  try {
    await main()
    prisma.$disconnect()
  }
  catch (err: any) {
    prisma.$disconnect()
    console.error(err.message)
    process.exit(1)
  }
}

app.listen(PORT, () => console.log(`\n-- server is listening to port:${PORT}\n\thttp://localhost:${PORT}\n`))

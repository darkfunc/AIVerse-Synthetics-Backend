import { OpenAI } from "openai"
import { PrismaClient } from "@prisma/client"

const prisma: PrismaClient = new PrismaClient()
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export { openai, prisma }
import { Router } from "express";
import { createText, deleteText, getTextById, getTextByUserId } from "../controllers/text.controller";
import { Auth } from "../middlewares/auth.middleware";

const textRouter:Router = Router()

textRouter.post("/create",Auth, createText)
textRouter.post("/find",Auth, getTextById)
textRouter.delete("/delete",Auth, deleteText)
textRouter.get("/all",Auth, getTextByUserId)

export{textRouter}
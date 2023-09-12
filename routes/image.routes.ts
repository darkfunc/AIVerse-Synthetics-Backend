import { Router } from "express";
import { createImage, deleteImage, getImageById, getUserImages } from "../controllers/image.controller";
import { Auth } from "../middlewares/auth.middleware";

const imageRouter:Router = Router()

imageRouter.post("/create",Auth, createImage)
imageRouter.post("/find",Auth, getImageById)
imageRouter.delete("/delete",Auth, deleteImage)
imageRouter.get("/all",Auth, getUserImages)

export{imageRouter}
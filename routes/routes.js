import { Router } from "express";
import {Login, createUser, Me, getDetails, deleteMe, editUser} from "../controllers/userController.js";
import {Auth} from "../middlewares/Auth.js"
import {deleteImages, generateImage, getUserImages, findImage} from "../controllers/imageController.js"
import { generateText } from "../controllers/textController.js";

const routes = Router()

//Authentication Routes 

routes.post("/auth/signup", createUser)
routes.post("/auth/signin", Login)
routes.get("/auth/me", Auth, Me)
routes.get("/auth/data", Auth, getDetails)
routes.delete("/auth/delete", Auth, deleteMe)
routes.patch("/auth/edit", Auth, editUser)

// API Routes

routes.get("/api/user/images/new", Auth, generateImage)
routes.get("/api/user/images/find", Auth, getUserImages)
routes.delete("/api/user/images/delete", Auth, deleteImages)
routes.get("/api/user/images", Auth, findImage)
routes.get("/api/user/texts/new", Auth, generateText)
// routes.delete("/api/texts/:id")
// routes.delete("/api/texts")

export{routes}
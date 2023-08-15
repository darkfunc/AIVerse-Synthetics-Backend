import { Router } from "express";
import {Login, createUser, Me, getDetails, deleteMe, editUser} from "../controllers/userController.js";
import {Auth} from "../middlewares/Auth.js"
import {deleteImages, generateImage, getUserImages} from "../controllers/imageController.js"

const routes = Router()

//Authentication Routes 

routes.post("/auth/signup", createUser)
routes.post("/auth/signin", Login)
routes.get("/auth/me", Auth, Me)
routes.get("/auth/data", Auth, getDetails)
routes.delete("/auth/delete", Auth, deleteMe)
routes.patch("/auth/edit", Auth, editUser)

// API Routes

// routes.get("/api/texts")
routes.get("/api/images", Auth, generateImage)
routes.get("/api/user/images", Auth, getUserImages)
// routes.get("/api/texts/:id")
routes.delete("/api/user/images", Auth, deleteImages)
// routes.delete("/api/texts/:id")
// routes.delete("/api/images")
// routes.delete("/api/texts")

export{routes}
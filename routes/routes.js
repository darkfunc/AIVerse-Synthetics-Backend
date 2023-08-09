import { Router } from "express";
import {Login, createUser, Me, getDetails, deleteMe, editUser} from "../controllers/userController.js";
import {Auth} from "../middlewares/Auth.js"

const routes = Router()

//Authentication Routes 

routes.post("/auth/signup", createUser)
routes.post("/auth/signin", Login)
routes.get("/auth/me", Auth, Me)
routes.get("/auth/data", Auth, getDetails)
routes.delete("/auth/delete", Auth, deleteMe)
routes.patch("/auth/edit", Auth, editUser)

// API Routes

// routes.get("api/texts")
// routes.get("api/images")
// routes.get("api/images/:id")
// routes.get("api/texts/:id")
// routes.delete("api/images/:id")
// routes.delete("api/texts/:id")
// routes.delete("api/images")
// routes.delete("api/texts")

export{routes}
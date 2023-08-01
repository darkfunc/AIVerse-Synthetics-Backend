import { Router } from "express";
import {createUser} from "../controllers/userController.js"

const routes = Router()

//Authentication Routes 

// routes.post("/auth/signup", createUser)
// routes.post("/auth/signin")
// routes.get("/auth/me")
// routes.patch("/auth/edit")
// routes.delete("/auth/delete")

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
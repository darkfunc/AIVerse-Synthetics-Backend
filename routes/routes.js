import { Router } from "express";
import {Login, createUser, Me, getDetails, deleteMe, editUser} from "../controllers/userController.js";
import {Auth} from "../middlewares/Auth.js"
import {deleteImages, generateImage, getUserImages, findImage} from "../controllers/imageController.js"
import { deleteText, findText, generateText, getUserTexts } from "../controllers/textController.js";

const routes = Router()

/*------------- Auth Routes-------------- */

routes.post("/auth/signup", createUser)
routes.post("/auth/signin", Login)
routes.get("/auth/me", Auth, Me)
routes.get("/auth/data", Auth, getDetails)
routes.delete("/auth/delete", Auth, deleteMe)
routes.patch("/auth/edit", Auth, editUser)

/*------------- API Routes-------------- */

// Images routes
routes.post("/api/user/images/new", Auth, generateImage)
routes.get("/api/user/images", Auth, getUserImages)
routes.delete("/api/user/images/delete", Auth, deleteImages)
routes.post("/api/user/images/find", Auth, findImage)

//Text routes
routes.post("/api/user/texts/new", Auth, generateText)
routes.get("/api/user/texts/", Auth, getUserTexts)
routes.delete("/api/user/texts/delete", Auth, deleteText)
routes.post("/api/user/texts/find", Auth, findText)

export{routes}
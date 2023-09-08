import { Router } from "express";
import {Login, createUser, Me, getDetails, deleteMe, editUser} from "../controllers/userController.js";
import {Auth} from "../middlewares/Auth.js"
import {deleteImages, generateImage, getUserImages, findImage} from "../controllers/imageController.js"
import { deleteText, findText, generateText, getUserTexts } from "../controllers/textController.js";

const routes = Router()

/*------------- Auth Routes-------------- */

const authRoutes = Router()

authRoutes.post("/signup", createUser)
authRoutes.post("/signin", Login)
authRoutes.get("/me", Auth, Me)
authRoutes.get("/data", Auth, getDetails)
authRoutes.delete("/delete", Auth, deleteMe)
authRoutes.patch("/edit", Auth, editUser)

/*------------- API Routes-------------- */

// Images routes

const apiRoutes = Router()

apiRoutes.post("/images/new", Auth, generateImage)
apiRoutes.get("/images", Auth, getUserImages)
apiRoutes.delete("/images/delete", Auth, deleteImages)
apiRoutes.post("/images/find", Auth, findImage)

//Text routes
apiRoutes.post("/texts/new", Auth, generateText)
apiRoutes.get("/texts/", Auth, getUserTexts)
apiRoutes.delete("/texts/delete", Auth, deleteText)
apiRoutes.post("/texts/find", Auth, findText)

routes.use("/auth", authRoutes)
routes.use("/api/user", apiRoutes)

export{routes}
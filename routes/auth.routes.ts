import { Router } from "express";
import { LoginUser, Me, createUser, deleteUser, updateUser } from "../controllers/user.controller";
import { Auth } from "../middlewares/auth.middleware";

const authRouter:Router = Router()

authRouter.post("/login", LoginUser)
authRouter.post("/signup", createUser)
authRouter.delete("/delete",Auth, deleteUser)
authRouter.get("/me",Auth, Me)
authRouter.patch("/update",Auth, updateUser)

export{authRouter}
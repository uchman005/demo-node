import { Router } from "express";
import {
    deleteUser,
    forgotPassword,
    login,
    logout,
    signup,
    update
} from "../controllers/auth.js";
const authRouter = Router();


authRouter.post("/login", login)
authRouter.post("/logout", logout)
authRouter.post("/forgot-password", forgotPassword)
authRouter.post("/signup", signup);
authRouter.put("/:id",  update)
authRouter.delete("/:id", deleteUser)

export default authRouter;
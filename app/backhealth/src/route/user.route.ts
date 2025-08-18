import { Router } from "express";
import { login } from "../controllers/auth/login/login.controller";
import { register } from "../controllers/auth/register/user.register";
import { authMiddleware } from "../middleware/authMiddleware";
import { registerPatient } from "../controllers/auth/register/patient.controller";
import { registerDoctor } from "../controllers/auth/register/doctor.controller";
import { registerWorkspace } from "../controllers/auth/register/workspace.controller";


export const userRoute = Router()

userRoute.post('/register' , register)
userRoute.post('/login' , login)
userRoute.use(authMiddleware)
userRoute.post("/register/patient" , registerPatient),
userRoute.post("/register/doctor" , registerDoctor)
userRoute.post("/register/workspace" , registerWorkspace)
import { Router, type Request, type  Response } from "express";
import {Signup,Login} from "./routes/login.js";

const route=Router();

route.get("/",(_,res:Response)=>{
   return res.json({
        message:"hi"
    })
})
route.post("/signup",Signup);
route.post("/login",Login);

export {route}
import { type Request, type Response } from "express";
import { signup } from "../zod.js";
import { json, ZodError } from "zod";

export function Signup(req: Request, res: Response) {
    const body = req.body;
    try {
        const data = signup.parse(body)
        return res.json({
            data
        })
    } catch (e) {
        if (e instanceof ZodError) {
            const error = JSON.parse(e.message);
            res.json({
                message: error[0].message
            }).status(404);
        } else {
            console.log("asldbfkl")
        }
    }

}

export function Login(req: Request, res: Response) {

}
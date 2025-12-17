import {} from "express";
import { signup } from "../zod.js";
import { ZodError } from "zod";
export default function Signup(req, res) {
    const body = req.body;
    try {
        const data = signup.parse(body);
        return res.json({
            body
        });
    }
    catch (e) {
        if (e instanceof ZodError) {
            res.json({
                message: e.message
            }).status(404);
        }
        else {
            console.log("asldbfkl");
        }
    }
}
//# sourceMappingURL=login.js.map
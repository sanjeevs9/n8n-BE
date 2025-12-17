import { Router } from "express";
import Signup from "./routes/login.js";
const route = Router();
route.get("/", (_, res) => {
    return res.json({
        message: "hi"
    });
});
route.post("/signup", Signup);
export { route };
//# sourceMappingURL=router.js.map
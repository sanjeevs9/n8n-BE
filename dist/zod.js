import zod from "zod";
export const signup = zod.object({
    email: zod.email("pass a email"),
    password: zod.string("pass is required").min(4, "min 4 letter is required"),
});
export const login = zod.object({
    email: zod.email("pass a email"),
    password: zod.string("pass is required")
});
//# sourceMappingURL=zod.js.map
const zod = require("zod");

const signupSchema = zod.object({
    username:zod.string(),
    name:zod.string(),
    password:zod.string().min(6)
})

const loginSchema = zod.object({
    username:zod.string(),
    password:zod.string().min(6)
})

module.exports = {signupSchema,loginSchema};


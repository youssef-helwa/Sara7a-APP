import Joi from "joi"


export const signupSchema = Joi.object({
    name : Joi.string()
    .required()
    .pattern(/^[a-zA-Z]+$/)
    .min(3)
    .max(30),

    email : Joi.string().email().required(),
    password: Joi.string()
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
    .required(),
    phone : Joi.string()
    .optional(),

    uniqueAccName: Joi.string()
        .min(3)
        .max(30)
        .alphanum()
        .required()

})

export const LoginSchema = Joi.object({
    email : Joi.string().email().required(),
    password: Joi.string()
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
    .required(),
})






export const UpdateSchema = Joi.object({
    name : Joi.string()
    .optional()
    .pattern(/^[a-zA-Z]+$/)
    .min(3)
    .max(30),

    password: Joi.string()
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
    .optional(),
    phone : Joi.string()
    .optional(),

    uniqueAccName: Joi.string()
        .min(3)
        .max(30)
        .alphanum()
        .optional()

})
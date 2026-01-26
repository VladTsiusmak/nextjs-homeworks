import Joi from "joi";

export const carValidators = Joi.object({
    brand: Joi.string()
        .pattern(new RegExp('^[a-zA-Zа-яА-ЯёЁіІїЇєЄҐґ]{1,20}$'))
        .messages({
            "string.pattern.base": "Only characters allowed",
            "string.max": "Brand must be less than 20 characters",
            "string.min": "Brand must be at least 1 characters",
        }),
    year: Joi.number()
        .min(1990)
        .max(2024)
        .messages({
            "number.max": "Year must be less 2024",
            "number.min": "Year must be at least 1990",
        }),
    price: Joi.number()
        .min(0)
        .max(100000000)
        .messages({
            "number.max": "Price must be less 100000000",
            "number.min": "Price must be at least 0",
        }),
})

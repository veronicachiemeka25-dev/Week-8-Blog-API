const Joi = require('joi')

const createPostSchema = Joi.object({
    title: Joi.string().min(5).max(200).required().trim(),
        content: Joi.string().min(20).required(),
});
  
const validatePost = async(req, res, next) => {
    console.log(req.body);
    const { error } = createPostSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message,

        });
    }

    next();
};
       
const UpdatePostSchema = Joi.object({
    title: Joi.string().min(5).max(200).trim(),
        content: Joi.string().min(20).trim(),
    });

    const validateUpdatePost = async(req, res, next) => {
    const { error } = UpdatePostSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message,

        });
    }

    next();
};

module.exports = {
    validatePost,
    validateUpdatePost,
};
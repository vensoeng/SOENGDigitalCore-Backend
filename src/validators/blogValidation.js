const Joi = require("joi");

const createBlogSchema = Joi.object({
  status: Joi.number().valid(0, 1).default(0),
  user_id: Joi.number().integer().min(1).empty("").optional(),
  title: Joi.string().trim().required().messages({
    "string.empty": "Title មិនអាចទទេបានទេ",
    "any.required": "សូមបញ្ចូល Title"
  }),
  title_kh: Joi.string().trim().allow("", null).optional(),
  des: Joi.string().trim().required().messages({
    "string.empty": "Description មិនអាចទទេបានទេ",
    "any.required": "សូមបញ្ចូល Description"
  }),
  des_kh: Joi.string().trim().allow("", null).optional(),
  detail: Joi.string().trim().allow("", null).optional(), 
  detail_kh: Joi.string().trim().allow("", null).optional(), 
  main_hastag: Joi.string().trim().allow('', null).optional(),
  main_hastag_kh: Joi.string().trim().allow("", null).optional(),
  hastag: Joi.string().trim().allow('', null).optional(),
  hastag_kh: Joi.string().trim().allow("", null).optional(),
  created_at: Joi.date().optional(),
  updated_at: Joi.date().optional()
});

const validateBlog = (req, res, next) => {
    const { error } = createBlogSchema.validate(req.body, { abortEarly: false });
    
    if (error) {
        const errorMessages = error.details.reduce((acc, current) => {
            acc[current.context.key] = current.message;
            return acc;
        }, {});
        
        return res.status(400).json({ 
            success: false, 
            errors: errorMessages 
        });
    }
    
    next();
};

module.exports = {
  validateBlog
};
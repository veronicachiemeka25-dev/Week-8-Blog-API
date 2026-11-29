  
const Joi = require('joi')

const PostModel = require("../models/post.model.js")
  
const createPost = async(req, res, next) => {
    const postSchema = Joi.object({
        title: Joi.string().min(5).required(),
        content: Joi.string().min(20).required(),
        author: Joi.string().optional().default('Guest')
    });

    const {error ,value} = postSchema.validate(req.body);
   
    if(error) {
        return res
        .status(400)
        .json({
          error,
        });
}

    try {
        const { title, content, author } = value;
        const newPost = new PostModel ({
            title,
            content,
            author: author || "Guest",
        }); 
        await newPost.save();

        return res.status(200).json({
            message: 'Post created',
            data: newPost,
        });
    } catch (error) {

        console.error(error)
       next(error); 
    }
    };
  
  const getAllPost = async(req, res, next) => {
    const {limit = 10, page = 1} = req.query

    const skip = (page -1) * limit;
    try {
        const post = await PostModel.find({})
        .sort({createdAt: -1})
        .limit(limit)
        .skip(skip);

        return res.status(200).json({
        message: 'post fetched',
        data: post,
        });
    } catch (error) {
      console.error(error)
       next(error); 
    }    
    }; 

     const getPostById = async(req, res, next) => {
    try {

        const post = await PostModel.findById(req.params.id)

        if(!post){
            return res.status(404).json({
                message: `Post with ${req.params.id} not found`,
            });
        }

         return res.status(200).json({
        message: 'post found',
        data: post,
        });
    } catch (error) {
       console.error(error)
       next(error);  
    }    
    };
  
     const updatePostById = async(req, res, next) => {

         const postSchema = Joi.object({
        title: Joi.string().min(5).optional(),
        content: Joi.string().min(20).optional(),
        author: Joi.string().optional()
    });

    const {error ,value} = postSchema.validate(req.body); 

    if(error) {
        return res.status(400).json('Please provide post title and content');
}
    try {
        const updatedPost = await PostModel.findByIdAndUpdate(
            req.params.id, 
            { ...value},
            {
                new: true,
                runValidators: true,
            }
        );

        if(!updatedPost) {
            return res.status(404).json({
                message: 'post not found',
            });
        }

           return res.status(200).json({
            message: 'post updated',
            data: updatedPost,
           });
    } catch (error) {
        next (error);
    }    
    };

     const deletePostById = async(req, res, next) => {
    try {
        const post = await PostModel.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(200).json({
                message: 'Post not found',
            });
        }
         res.status(200).json('post deleted');
    } catch (error) {
        next(NativeError);
    }    
    };

    const searchPost = async (req, res, next) => {
  try {
    const query = (req.query.q || '').trim();

    if (!query) {
      return res.status(400).json({
        message: 'Search query parameter "q" is required',
      });
    }

    const post = await PostModel.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    ).sort({ score: { $meta: 'textScore' } });

    return res.status(200).json({
      message: 'Post fetched',
      data: post,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
    module.exports = {
        createPost,
        getAllPost,
        getPostById,
        updatePostById,
        deletePostById,
        searchPost,
    }
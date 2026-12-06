  
const Joi = require('joi')

const PostModel = require("../models/post.model.js");
const createPost = async(req, res, next) => {
try {
    const newPost = new PostModel({
       
        title: req.body.title,
        content: req.body.content,
        author: req.user._id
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
    try {
        console.log(req.user);
        const posts = await PostModel.find().populate("author", "name_id email");
        
        return res.status(200).json({
        message: 'post fetched',
        data: posts,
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
            return res.status(404).json({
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
const requireAuth = require('../middlewares/requireAuth');

const express = require('express');

const {
    createPost, 
    getAllPost, 
    getPostById, 
    updatePostById, 
    deletePostById, 
    searchPost,
} = require('../controllers/post.controller'); 
const {
    validatePost,
    validateUpdatePost,
}  = require('../validations/post.validation.js');

        
        

const router = express.Router()

router.post('/post', validatePost, requireAuth, createPost);

router.get('/post', requireAuth, getAllPost);

router.get('/post/search', requireAuth, searchPost);

router.get('/post/:id', requireAuth, getPostById);

router.put('/post/:id',  validateUpdatePost, updatePostById);

router.delete('/post/:id', deletePostById);

 

module.exports = router;


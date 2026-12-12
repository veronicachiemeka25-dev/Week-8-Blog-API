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

router.post('/posts', requireAuth, validatePost, createPost);

router.get('/posts', requireAuth, getAllPost);

router.get('/posts/search', requireAuth, searchPost);

router.get('/posts/:id', requireAuth, getPostById);

router.put('/posts/:id', requireAuth, validateUpdatePost, updatePostById);

router.delete('/posts/:id', requireAuth, deletePostById);

 

module.exports = router;


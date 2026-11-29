

const express = require('express');

const {
    createPost, 
    getAllPost, 
    getPostById, 
    updatePostById, 
    deletePostById, 
    searchPost,
} = require('../controllers/post.controller'); 
        
        

const router = express.Router()

router.post('/post', createPost);

router.get('/post', getAllPost);

router.get('/post/search', searchPost);

router.get('/post/:id', getPostById);

router.put('/post/:id', updatePostById);

router.delete('/post/:id', deletePostById);

 

module.exports = router;


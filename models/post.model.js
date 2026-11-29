const mongoose = require('mongoose'); 
 
const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 5,
    },
    content: {
        type: String,
        required: true,
        minLength: 20,
    },
    author:{
        type: String,
        default: 'Guest',
    },
},
{ timestamps: true }
);

postSchema.index({ title: 'text', content: 'text', author: 'text'});

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
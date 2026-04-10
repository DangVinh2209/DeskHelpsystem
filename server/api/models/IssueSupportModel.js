const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// const VocabSchema = new Schema(
const IssueSupportSchema = new Schema(
    {

        IssueCode:{
            type: String,
            required: 'Issue Code cannot be blank'
        },
        Solution:{
            type: String,
            required: 'Solution cannot be blank'
        },
        Field:{
            type: String,
            required: 'Field cannot be blank'
        },
        ImageURL:{
            type: String,
            required: 'Image URL cannot be blank'
        }
    },
    {collection: 'support'}//support is name of collection(table) in database
);
//Support is name of model
module.exports = mongoose.model('Support', IssueSupportSchema);
const mongoose = require('mongoose');
const Schema = mongoose.Schema;



// const VocabSchema = new Schema(
const ScoreSchema = new Schema(
    {
        Email:{
            type: String,
            required: 'Email cannot be blank'
        },
        Score:{
            type: Number,
            required: true
        },
        Date:{
            type: Date,
            default: Date.now
        }
    },
    {collection: 'scores'}//scores is name of collection(table) in database
);
//Scores is name of model
module.exports = mongoose.model('Score', ScoreSchema); 
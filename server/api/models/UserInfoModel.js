const mongoose = require('mongoose');
const Schema = mongoose.Schema;



// const VocabSchema = new Schema(
const UserInfoSchema = new Schema(
    {

        UserName:{
            type: String,
            required: 'User Name cannot be blank'
        },
        Email:{
            type: String,
            required: 'Email cannot be blank'
        },
        Password:{
            type: String,
            required: 'Password cannot be blank'
        },
        Role:{
            type: String,
            required: true
        }
    },
    {collection: 'users'}//users is name of collection(table) in database
);
//Users is name of model
module.exports = mongoose.model('User', UserInfoSchema); 
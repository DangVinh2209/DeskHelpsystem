const mongoose = require('mongoose');
const Score = mongoose.model('Score');

exports.create_a_score = async (req, res) => {
    try {
        const new_score = new Score(req.body);
        const savedScore = await new_score.save();
        res.json(savedScore);
    } catch (err) {
        res.status(500).send(err);
    }
};

exports.list_all_scores = async (req, res) => {
    try {
        const scores = await Score.find();//will call server.js
        res.json(scores);
    } catch (err) {
        res.status(500).send(err);
    }
};
const mongoose = require('mongoose');
const Issue = mongoose.model('Support');

// GET all words
exports.list_all_issues = async (req, res) => {
    try {
        const issues = await Issue.find();//will call server.js
        res.json(issues);
    } catch (err) {
        res.status(500).send(err);
    }
};

// CREATE a word
exports.create_an_issue = async (req, res) => {
    try {
        const new_issue = new Issue(req.body);
        const savedIssue = await new_issue.save();
        res.json(savedIssue);
    } catch (err) {
        res.status(500).send(err);
    }
};

// READ one word
exports.read_an_issue = async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.issueId);//issueId because backend routes defined it.
        res.json(issue);
    } catch (err) {
        res.status(500).send(err);
    }
};

// UPDATE a word
exports.update_an_issue = async (req, res) => {
    try {
        const issue = await Issue.findOneAndUpdate(
            { _id: req.params.issueId },
            req.body,
            { new: true }
        );
        res.json(issue);
    } catch (err) {
        res.status(500).send(err);
    }
};

// DELETE a word
exports.delete_an_issue = async (req, res) => {
    try {
        await Issue.deleteOne({ _id: req.params.issueId });
        res.json({
            message: 'Issue successfully deleted',
            _id: req.params.issueId
        });
    } catch (err) {
        res.status(500).send(err);
    }
};
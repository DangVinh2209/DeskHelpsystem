const mongoose = require('mongoose');
const User = mongoose.model('User');

// GET all words
exports.list_all_users = async (req, res) => {
    try {
        const users = await User.find();//will call server.js
        res.json(users);
    } catch (err) {
        res.status(500).send(err);
    }
};

// CREATE a word
exports.create_a_user = async (req, res) => {
    try {
        const new_user = new User(req.body);
        const savedUser = await new_user.save();
        res.json(savedUser);
    } catch (err) {
        res.status(500).send(err);
    }
};

// READ one word
exports.read_a_user = async (req, res) => {
    try {
        const user = await User.find({ Email: req.params.Email });//userId because backend routes defined it.
        res.json(user);
    } catch (err) {
        res.status(500).send(err);
    }
};

// UPDATE a word
exports.update_a_user = async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: req.params.userId },
            req.body,
            { new: true }
        );
        res.json(user);
    } catch (err) {
        res.status(500).send(err);
    }
};

// DELETE a word
exports.delete_a_user = async (req, res) => {
    try {
        await User.deleteOne({ _id: req.params.userId });
        res.json({
            message: 'User successfully deleted',
            _id: req.params.userId
        });
    } catch (err) {
        res.status(500).send(err);
    }
};



// LOGIN
exports.login_user = async (req, res) => {
    try {
        const { Email, Password } = req.body;

        // 🔍 find user by email
        const user = await User.findOne({ Email: Email });

        if (user===null) {
            return res.status(401).json({ message: "User not found" });
        }

        // 🔒 compare password
        if (user.Password !== Password) {
            return res.status(401).json({ message: "Wrong password" });
        }

        // ✅ success
        res.json({
            message: "Login successful",
            user: user
        });

    } catch (err) {
        console.error(err);
        res.status(500).send(err);
    }
};
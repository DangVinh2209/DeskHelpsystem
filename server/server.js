const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
require('./api/models/IssueSupportModel');
require('./api/models/UserInfoModel');
const routes = require('./api/routes/IssueSupportRoutes');
const userRoutes = require('./api/routes/UserInfoRoutes');

mongoose.Promise = global.Promise;
//mongoose.connect("mongodb+srv://vd4383809_db_user:1234@fgwweb2.xygsrge.mongodb.net/VocabBuilder");
mongoose.connect("mongodb+srv://vd4383809_db_user:1234@fgwweb2.xygsrge.mongodb.net/CustomerSupport");
const port = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

routes(app);
userRoutes(app);

app.listen(port);

app.use((req, res) => {
    res.status(404).send({url: req.originalUrl + ' not found'})
});

console.log(`Server is running on port http://localhost:${port}`);
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const multer = require("multer");
const path = require("path");

// models
require('./api/models/IssueSupportModel');
require('./api/models/UserInfoModel');
require('./api/models/ScoreModel');

// routes
const routes = require('./api/routes/IssueSupportRoutes');
const userRoutes = require('./api/routes/UserInfoRoutes');
const scoreRoute = require('./api/routes/ScoreRoute');

// ================= DB =================
mongoose.Promise = global.Promise;

mongoose.connect(
  "mongodb+srv://vd4383809_db_user:1234@fgwweb2.xygsrge.mongodb.net/CustomerSupport"
);

// ================= APP =================
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ================= IMAGE UPLOAD =================

// storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "assets/"); // save into /assets
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// make /assets public
app.use("/assets", express.static("assets"));

// upload route
app.post("/upload", upload.single("image"), (req, res) => {
  try {
    res.json({
      imageUrl: `http://localhost:${port}/assets/${req.file.filename}`
    });
  } catch (err) {
    res.status(500).json({ error: "Upload failed" });
  }
});

// ================= ROUTES =================
routes(app);
userRoutes(app);
scoreRoute(app);

// ================= ERROR =================
app.use((req, res) => {
  res.status(404).send({ url: req.originalUrl + ' not found' });
});

// ================= START =================
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});




const express = require("express");
const multer = require("multer");
const controller = require("../controllers/analyzeController");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/analyze", upload.single("file"), controller.analyze);

module.exports = router;
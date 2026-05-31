const express = require("express");
const router = express.Router();

const multer = require("multer");
const controller = require("../controllers/resumeController");

const upload = multer({ dest: "uploads/" });

router.post(
  "/analyze",
  upload.single("resume"),
  controller.analyzeResume
);

router.get("/results", controller.getResults);

router.delete("/delete/:id", controller.deleteCandidate);

module.exports = router;
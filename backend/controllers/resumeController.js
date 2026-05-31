const fs = require("fs");
const pdfParse = require("pdf-parse");
const natural = require("natural");
const Candidate = require("../models/candidateModel");

/* =========================
   NLP FUNCTIONS
========================= */

function getMatchedSkills(text, skills) {
  return skills.filter(skill =>
    text.toLowerCase().includes(skill.toLowerCase())
  );
}

function getMissingSkills(skills, matched) {
  return skills.filter(skill => !matched.includes(skill));
}

function calculateScore(matched, total) {
  return ((matched.length / total) * 100).toFixed(2);
}

/* =========================
   MAIN ANALYZE API
========================= */

exports.analyzeResume = async (req, res) => {
  try {
    const jd = req.body.jd;

    const jdSkills = jd.split(",").map(s => s.trim());

    const filePath = req.file.path;

    const fileBuffer = fs.readFileSync(filePath);

    const pdfData = await pdfParse(fileBuffer);

    const resumeText = pdfData.text;

    // NLP Matching
    const matchedSkills = getMatchedSkills(resumeText, jdSkills);

    const missingSkills = getMissingSkills(jdSkills, matchedSkills);

    const score = calculateScore(matchedSkills, jdSkills.length);

    // TF-IDF (AI PART)
    const TfIdf = natural.TfIdf;
    const tfidf = new TfIdf();

    tfidf.addDocument(resumeText);
    tfidf.addDocument(jd);

    let similarityScore = 0;

    tfidf.tfidfs(jd, function (i, measure) {
      similarityScore = measure;
    });

    // Save to DB
    Candidate.create({
      name: req.file.originalname,
      score,
      matched_skills: matchedSkills.join(", "),
      missing_skills: missingSkills.join(", "),
      filename: req.file.filename
    }, (err) => {
      if (err) console.log(err);
    });

    res.json({
      success: true,
      name: req.file.originalname,
      score,
      matchedSkills,
      missingSkills,
      similarityScore
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server Error" });
  }
};

/* =========================
   GET ALL RESULTS
========================= */

exports.getResults = (req, res) => {
  Candidate.getAll((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

/* =========================
   DELETE CANDIDATE
========================= */

exports.deleteCandidate = (req, res) => {
  Candidate.delete(req.params.id, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Deleted Successfully" });
  });
};
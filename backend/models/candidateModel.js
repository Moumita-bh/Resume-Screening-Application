const db = require("../config/db");

const Candidate = {
  create: (data, callback) => {
    const sql = `
      INSERT INTO candidates 
      (name, score, matched_skills, missing_skills, filename)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        data.name,
        data.score,
        data.matched_skills,
        data.missing_skills,
        data.filename
      ],
      callback
    );
  },

  getAll: (callback) => {
    db.query(
      "SELECT * FROM candidates ORDER BY score DESC",
      callback
    );
  },

  delete: (id, callback) => {
    db.query(
      "DELETE FROM candidates WHERE id=?",
      [id],
      callback
    );
  }
};

module.exports = Candidate;
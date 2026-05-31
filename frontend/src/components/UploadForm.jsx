import { useState } from "react";
import axios from "axios";

const UploadForm = ({ refreshResults }) => {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume || !jd) {
      alert("Please upload resume and enter JD");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("jd", jd);

      await axios.post(
        "http://localhost:4000/api/analyze",
        formData
      );

      alert("Resume analyzed successfully");

      setResume(null);
      setJd("");

      refreshResults();
    } catch (error) {
      console.error(error);
      alert("Error analyzing resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Upload Resume</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setResume(e.target.files[0])}
        />

        <textarea
          placeholder="Enter Job Description Skills (React, Node, MySQL)"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
        />

        <button type="submit">
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </form>
    </div>
  );
};

export default UploadForm;
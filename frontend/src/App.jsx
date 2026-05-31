import { useEffect, useState } from "react";
import axios from "axios";

import UploadForm from "./components/UploadForm";
import ResultsTable from "./components/ResultsTable";

import "./App.css";

function App() {
  const [candidates, setCandidates] = useState([]);

  const fetchResults = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/results"
      );

      setCandidates(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  return (
    <div className="container">
      <h1>AI Resume Screening System</h1>

      <UploadForm refreshResults={fetchResults} />

      <ResultsTable candidates={candidates} />
    </div>
  );
}

export default App;
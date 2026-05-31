const ResultsTable = ({ candidates }) => {
  return (
    <div className="card">
      <h2>Ranked Candidates</h2>

      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Score</th>
            <th>Matched Skills</th>
            <th>Missing Skills</th>
          </tr>
        </thead>

        <tbody>
          {candidates.map((candidate, index) => (
            <tr key={candidate.id}>
              <td>{index + 1}</td>

              <td>{candidate.name}</td>

              <td>{candidate.score}%</td>

              <td>{candidate.matched_skills}</td>

              <td>{candidate.missing_skills}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResultsTable;
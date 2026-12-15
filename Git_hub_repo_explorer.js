import { useState } from "react";

function GitHubExplorer() {
  const [username, setUsername] = useState("");
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");

  const searchUser = async () => {
    if (!username.trim()) return;

    setError("");
    setRepos([]);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`
      );

      if (!response.ok) throw new Error("User not found");

      const data = await response.json();
      setRepos(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>GitHub Repository Explorer</h2>

      <input
        value={username}
        onChange={e => setUsername(e.target.value)}
        placeholder="Enter GitHub username"
      />

      <button onClick={searchUser}>Search</button>

      {error && <p>{error}</p>}

      {repos.map(repo => (
        <div key={repo.id}>
          <h3>{repo.name}</h3>
          <p>{repo.description || "No description"}</p>
          <p>⭐ {repo.stargazers_count}</p>
          <a href={repo.html_url} target="_blank" rel="noreferrer">
            View Repository
          </a>
        </div>
      ))}
    </div>
  );
}

export default GitHubExplorer;

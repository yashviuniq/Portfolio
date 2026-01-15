import { useState, useEffect } from "react";

export default function GithubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/users/yashviuniq/repos?per_page=100")
      .then((res) => res.json())
      .then((data) => {
        // Remove forks & sort by stars
        const filtered = data
          .filter(repo => !repo.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count);

        setRepos(filtered);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="github-section">
      <h2>My GitHub Projects</h2>

      {loading && <p style={{ color: "#0ff" }}>Loading projects...</p>}

      <div className="repo-list">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-card"
          >
            <h3>{repo.name}</h3>
            <p>{repo.description || "No description available"}</p>
            <small>⭐ {repo.stargazers_count}</small>
          </a>
        ))}
      </div>
    </div>
  );
}

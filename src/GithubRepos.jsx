import { useState, useEffect } from "react";

export default function GithubRepos() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch("https://api.github.com/users/yashviuniq/repos?sort=updated")
      .then((res) => res.json())
      .then((data) => setRepos(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="github-section">
      <h2>My GitHub Projects</h2>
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
            <p>{repo.description ? repo.description : "No description"}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

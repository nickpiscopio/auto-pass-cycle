import React, { useState } from "react";

export default function App() {
  const [url, setUrl] = useState("");
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!url) return setError("URL is required");

    try {
      new URL(url);
    } catch (_) {
      return setError("Invalid URL");
    }

    if (!user) return setError("Username/email is required");

    if (!password) return setError("Password is required");

    setSubmitted(true);

    console.log({ url, user, password });
  };

  return (
    <div className="container">
      <h1>Enter Crednetials</h1>
      <p>Enter the credentials below to change your password.</p>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          URL
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            required
          />
        </label>

        <label>
          Username or Email
          <input
            type="text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <div className="error">{error}</div>}

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div className="result">Form submitted — check console</div>
      )}
    </div>
  );
}

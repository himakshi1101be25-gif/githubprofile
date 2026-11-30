import { useState } from 'react';
import './App.css';

const App = () => {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function searchUser(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setUser(null);

    try {
      let url = `https://api.github.com/users/${encodeURIComponent(username)}`;

      const res = await fetch(url);

      if (!res.ok) throw new Error('User not found');

      const data = await res.json();
      setUser(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>GitHub Profile Viewer</h1>

      <form onSubmit={searchUser}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username"
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div className="profile">
        {user && (
          <div className="profile-data">
            <img src={user.avatar_url} alt={user.name || user.login} />
            <h2>{user.name || user.login}</h2>
            <p>{user.bio}</p>
          </div>
        )}

        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
};

export default App;
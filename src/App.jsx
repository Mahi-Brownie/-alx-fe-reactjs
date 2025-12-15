<<<<<<< HEAD
import { useState } from 'react';
import logo from './logo.svg';
import './App.css';

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>Vite + React</h1>
        <p>
          <button onClick={() => setCount(count => count + 1)}>
            count is {count}
          </button>
        </p>
        <p>
          Edit <code>App.jsx</code> and save to test HMR updates.
        </p>
        <p>
          <a
            className="App-link"
            href="https://react.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn React
          </a>
          {' | '}
          <a
            className="App-link"
            href="https://vitejs.dev/guide/features.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vite Docs
          </a>
        </p>
      </header>
    </div>
  );
};
=======
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import { searchUser } from "./services/githubService";

function App() {
    const [user, setUser] = useState(null);

    const handleSearch = async (username) => {
        try {
            const res = await searchUser(username);
            setUser(res.data);
        } catch (err) {
            console.error(err);
            setUser(null);
        }
    };

    return (
        <div>
            <h1>GitHub User Search</h1>
            <SearchBar onSearch={handleSearch} />
            <UserCard user={user} />
        </div>
    );
}
>>>>>>> 43368785a934433a5389f75e885e3e1cb9d3fb3c

export default App;

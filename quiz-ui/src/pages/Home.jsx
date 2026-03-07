import { useState } from 'react';

function Home({ onStart }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) onStart(name);
  };

  return (
    <div className="home-container">
      <h1 style={{ color: '#ffcc00', fontSize: '2.5rem', marginBottom: '20px' }}>🕹️ RETRO QUIZ</h1>
      <p style={{ fontSize: '0.7rem', color: '#00ff00', marginBottom: '30px' }}>[ INSERT YOUR NAME ]</p>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="PLAYER 1"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br />
        <button type="submit">PRESS START</button>
      </form>
    </div>
  );
}

export default Home;
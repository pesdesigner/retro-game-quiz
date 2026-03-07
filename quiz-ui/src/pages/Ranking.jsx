import { useEffect, useState } from 'react';
import api from '../services/api';

function Ranking() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    api.get('/results/ranking')
      .then(res => setLeaders(res.data))
      .catch(err => console.error("Erro no ranking", err));
  }, []);

  return (
    <div className="ranking-container">
      <h2 style={{ color: '#ffcc00', marginBottom: '20px' }}>🏆 HIGH SCORES</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.7rem' }}>
        <thead>
          <tr style={{ color: '#ff00ff', borderBottom: '2px solid #333' }}>
            <th style={{ padding: '10px' }}>RANK</th>
            <th>NAME</th>
            <th>SCORE</th>
          </tr>
        </thead>
        <tbody>
          {leaders.map((player, index) => (
            <tr key={player.id} style={{ borderBottom: '1px solid #222' }}>
              <td style={{ padding: '15px' }}>{index + 1}#</td>
              <td>{player.playerName}</td>
              <td style={{ color: '#00ff00' }}>{player.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Ranking;
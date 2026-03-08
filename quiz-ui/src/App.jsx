import { useState } from 'react';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import api from './services/api';
import Ranking from './pages/Ranking';
import './App.css';
import Admin from './pages/Admin';

function App() {
  const [playerName, setPlayerName] = useState('');
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [showRanking, setShowRanking] = useState(false);

  const isAdmin = window.location.pathname === '/admin';

  const handleStartGame = (name) => {
    setPlayerName(name);
    setGameStarted(true);
  };

  const handleFinishQuiz = async (score) => {
    setFinalScore(score);
    setGameOver(true);

    // 🚀 ENVIANDO PARA O SEU BACKEND!
    try {
      await api.post('/results', {
        playerName: playerName,
        score: score
      });
      console.log("Resultado salvo com sucesso!");
    } catch (err) {
      console.error("Erro ao salvar resultado", err);
    }
  };

  return (

    <div className="App">
    {isAdmin ? (
      <Admin />
    ) : (
      <>
              {!gameStarted && !gameOver && <Home onStart={handleStartGame} />}

      {gameStarted && !gameOver && (
        <Quiz playerName={playerName} onFinish={handleFinishQuiz} />
      )}

      {gameOver && (
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
          {!showRanking ? (
            <>
              <h1>Fim de Jogo! 🏁</h1>
              <p>{playerName}, sua pontuação foi: <strong>{finalScore}</strong></p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button onClick={() => window.location.reload()}>JOGAR NOVAMENTE</button>
                <button onClick={() => setShowRanking(true)}>VER RANKING</button>
              </div>
            </>
          ) : (
            <>
              <Ranking />
              <button onClick={() => window.location.reload()} style={{ marginTop: '20px' }}>
                VOLTAR AO INÍCIO
              </button>
            </>
          )}
        </div>
      )}
      </>
    )}
  </div>

  );
}

export default App;
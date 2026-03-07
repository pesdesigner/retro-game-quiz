import { useState, useEffect } from 'react';
import api from '../services/api';

function Quiz({ playerName, onFinish }) {
  const [questions, setQuestions] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/questions')
      .then(res => {
        setQuestions(res.data);
        setLoading(false);
      })
      .catch(err => console.error("Erro ao carregar quiz", err));
  }, []);

  const handleAnswer = (choice) => {
    const isCorrect = choice === questions[currentStep].照顾; // Atenção: verifique se no seu banco o campo é 'resposta'
    // Correção: No seu código Java o campo é 'resposta'. Ajustando:
    const correct = choice === questions[currentStep].resposta;
    
    const newScore = score + (correct ? 1 : 0);
    setScore(newScore);

    if (currentStep + 1 < questions.length) {
      setCurrentStep(currentStep + 1);
    } else {
      onFinish(newScore);
    }
  };

  if (loading) return <h2 style={{ color: '#00ff00' }}>LOADING...</h2>;

  const currentQ = questions[currentStep];

  return (
    <div className="quiz-container">
      <p style={{ fontSize: '0.6rem', color: '#ff00ff' }}>STAGE {currentStep + 1} / {questions.length}</p>
      <h2 style={{ margin: '30px 0', lineHeight: '1.4' }}>{currentQ.pergunta}</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {currentQ.opcoes.map((opt, index) => (
          <button key={index} onClick={() => handleAnswer(opt)}>
            {opt}
          </button>
        ))}
      </div>
      
      {currentQ.dica && (
        <p style={{ marginTop: '20px', fontSize: '0.5rem', color: '#666' }}>
          HINT: {currentQ.dica}
        </p>
      )}
    </div>
  );
}

export default Quiz;
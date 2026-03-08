import { useState, useEffect } from 'react';
import api from '../services/api';

function Quiz({ playerName, onFinish }) {
  const [questions, setQuestions] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState([]);

  useEffect(() => {
    api.get('/questions')
      .then(res => {
        setQuestions(res.data);
        setLoading(false);
      })
      .catch(err => console.error("Erro ao carregar quiz", err));
  }, []);

  const calculateScore = (userChoices, question) => {
    const correctAnswers = question.resposta.split(',').map(s => s.trim());
    let pointsEarned = 0;

    if (question.tipo === 'ALTERNATIVA') {
      if (userChoices[0] === correctAnswers[0]) pointsEarned = 10;
    } else {
      // Múltipla Escolha: compara as seleções com as respostas corretas
      const matches = userChoices.filter(choice => correctAnswers.includes(choice)).length;
      if (matches === 2) pointsEarned = 10;
      else if (matches === 1) pointsEarned = 5;
    }

    const finalNewScore = score + pointsEarned;
    setScore(finalNewScore);

    // Pequeno delay para o jogador ver que selecionou a segunda opção antes de trocar de tela
    setTimeout(() => {
      if (currentStep + 1 < questions.length) {
        setCurrentStep(currentStep + 1);
        setSelectedAnswers([]); // Limpa as seleções para a próxima pergunta
      } else {
        onFinish(finalNewScore); // Passa o valor calculado real, não o estado 'score'
      }
    }, 500);
  };

  const handleAnswer = (choice) => {
    const currentQ = questions[currentStep];

    // Impede clicar na mesma opção duas vezes na múltipla escolha
    if (selectedAnswers.includes(choice)) return;

    if (currentQ.tipo === 'MULTIPLA') {
      const newSelections = [...selectedAnswers, choice];
      setSelectedAnswers(newSelections);

      if (newSelections.length === 2) {
        calculateScore(newSelections, currentQ);
      }
    } else {
      calculateScore([choice], currentQ);
    }
  };

  if (loading) return <h2 style={{ color: '#00ff00' }}>LOADING...</h2>;
  if (questions.length === 0) return <h2 style={{ color: '#ff0000' }}>NO QUESTIONS FOUND.</h2>;

  const currentQ = questions[currentStep];

  const styles = {
    imageContainer: { marginBottom: '20px', textAlign: 'center' },
    questionImage: {
      maxWidth: '100%',
      maxHeight: '200px',
      border: '4px solid #444',
      borderRadius: '5px',
      objectFit: 'contain'
    }
  };

  return (
    <div className="quiz-container">
      <p style={{ fontSize: '0.6rem', color: '#ff00ff' }}>STAGE {currentStep + 1} / {questions.length}</p>

      {/* Indicador visual para Múltipla Escolha */}
      {currentQ.tipo === 'MULTIPLA' && (
        <p style={{ fontSize: '0.5rem', color: '#00ff00' }}>[ SELECT 2 ANSWERS ]</p>
      )}

      <h2 style={{ margin: '20px 0', lineHeight: '1.4' }}>{currentQ.pergunta}</h2>

      {currentQ.imageUrl && (
        <div style={styles.imageContainer}>
          <img
            src={currentQ.imageUrl}
            alt="Desafio"
            style={styles.questionImage}
            onError={(e) => e.target.style.display = 'none'}
          />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {currentQ.opcoes.map((opt, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(opt)}
            style={{
              // Se a opção estiver na lista de selecionadas, aplica o estilo rosa
              backgroundColor: selectedAnswers.includes(opt) ? '#ff00ff' : '',
              opacity: selectedAnswers.includes(opt) ? 0.8 : 1,
              transition: 'all 0.2s ease',
              border: selectedAnswers.includes(opt) ? '2px solid #fff' : ''
            }}
          >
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
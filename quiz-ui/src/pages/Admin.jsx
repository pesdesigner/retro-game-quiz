import { useState, useEffect } from 'react';
import api from '../services/api';
import './Admin.css';

function Admin() {
    const [questions, setQuestions] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [newQuestion, setNewQuestion] = useState({
        pergunta: '',
        resposta: '',
        resposta2: '',
        dica: '',
        tipo: 'ALTERNATIVA',
        imageUrl: '',
        opcoes: ['', '', '', '']
    });

    const handleEdit = (q) => {
        setEditingId(q.id);
        setShowForm(true);

        // Separa as respostas que vieram do banco com vírgula para o array do DTO
        const respostasArray = q.resposta.split(',');

        setNewQuestion({
            pergunta: q.pergunta,
            resposta: respostasArray[0] || '',
            resposta2: respostasArray[1] || '',
            dica: q.dica,
            tipo: q.tipo,
            imageUrl: q.imageUrl || '',
            opcoes: q.opcoes
        });
    };

    useEffect(() => { loadQuestions(); }, []);

    const loadQuestions = async () => {
        const res = await api.get('/questions');
        setQuestions(res.data);
    };

    const handleOptionChange = (index, value) => {
        const updatedOptions = [...newQuestion.opcoes];
        updatedOptions[index] = value;
        setNewQuestion({ ...newQuestion, opcoes: updatedOptions });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const dataToSend = { ...newQuestion };
            if (newQuestion.tipo === 'MULTIPLA') {
                dataToSend.respostasCorretas = [newQuestion.resposta, newQuestion.resposta2];
            } else {
                dataToSend.respostasCorretas = [newQuestion.resposta];
            }

            if (editingId) {
                // Se tem um ID, é uma edição (PUT)
                await api.put(`/questions/${editingId}`, dataToSend);
                alert("Pergunta atualizada! 🆙");
            } else {
                // Se não tem ID, é uma criação (POST)
                await api.post('/questions', dataToSend);
                alert("Pergunta criada! 🚀");
            }

            // Limpa tudo
            setEditingId(null);
            setShowForm(false);
            setNewQuestion({ pergunta: '', resposta: '', resposta2: '', dica: '', tipo: 'ALTERNATIVA', imageUrl: '', opcoes: ['', '', '', ''] });
            loadQuestions();
        } catch (err) {
            console.error("Erro ao salvar:", err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Deseja apagar esse registro do banco?")) {
            await api.delete(`/questions/${id}`);
            loadQuestions();
        }
    };

return (
        <div className="admin-container">
            <h1 className="admin-title">🛠️ ADMIN PANEL</h1>

            {!showForm ? (
                <button onClick={() => setShowForm(true)} style={{ marginBottom: '20px' }}>
                    + ADD NEW CHALLENGE
                </button>
            ) : (
                <form onSubmit={handleSubmit} className="admin-form">
                    <h2>{editingId ? "EDIT QUESTION" : "NEW QUESTION"}</h2>
                    
                    <input
                        placeholder="Questão"
                        value={newQuestion.pergunta}
                        onChange={e => setNewQuestion({ ...newQuestion, pergunta: e.target.value })}
                        required
                    />

                    <p className="label-tipo">TIPO DE QUESTÃO:</p>
                    <select
                        value={newQuestion.tipo}
                        onChange={e => setNewQuestion({ ...newQuestion, tipo: e.target.value })}
                    >
                        <option value="ALTERNATIVA">ALTERNATIVA (1 RESPOSTA)</option>
                        <option value="MULTIPLA">MÚLTIPLA ESCOLHA (2 RESPOSTAS)</option>
                    </select>

                    <input
                        placeholder="Resposta Correta 1"
                        value={newQuestion.resposta}
                        onChange={e => setNewQuestion({ ...newQuestion, resposta: e.target.value })}
                        required
                    />

                    {newQuestion.tipo === 'MULTIPLA' && (
                        <input
                            placeholder="Resposta Correta 2"
                            value={newQuestion.resposta2}
                            onChange={e => setNewQuestion({ ...newQuestion, resposta2: e.target.value })}
                            required
                            className="input-multipla"
                        />
                    )}

                    <input
                        placeholder="Dica (Opcional)"
                        value={newQuestion.dica}
                        onChange={e => setNewQuestion({ ...newQuestion, dica: e.target.value })}
                    />

                    <input
                        placeholder="URL da Imagem (JPG, PNG, GIF)"
                        value={newQuestion.imageUrl}
                        onChange={e => setNewQuestion({ ...newQuestion, imageUrl: e.target.value })}
                    />

                    <div style={{ margin: '15px 0' }}>
                        <p style={{ fontSize: '0.6rem' }}>OPTIONS:</p>
                        {newQuestion.opcoes.map((opt, i) => (
                            <input
                                key={i}
                                placeholder={`Opção ${i + 1}`}
                                value={opt}
                                onChange={e => handleOptionChange(i, e.target.value)}
                                required
                            />
                        ))}
                    </div>

                    <button type="submit" className="btn-save">SAVE TO DATABASE</button>
                    <button type="button" onClick={() => {setShowForm(false); setEditingId(null);}} className="btn-cancel">CANCEL</button>
                </form>
            )}

            <div style={{ marginTop: '40px' }}>
                <h2 className="section-title">EXISTING QUESTIONS</h2>
                {questions.map(q => (
                    <div key={q.id} className="question-item">
                        <span className="question-text">
                            <span className="question-id">#{q.id}</span> - {q.pergunta} 
                            <span className="question-meta">({q.tipo})</span>
                        </span>
                        <div className="button-group">
                            <button onClick={() => handleEdit(q)} className="btn-action btn-edit">EDIT</button>
                            <button onClick={() => handleDelete(q.id)} className="btn-action btn-delete">DELETE</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Admin;
🕹️ Retro-Game Quiz (Full Stack)
Uma aplicação completa de Quiz com temática de jogos retrô, construída com arquitetura de microserviços no backend e uma interface moderna e responsiva no frontend.

🚀 Novidades da v3.0
Frontend em React: Interface interativa inspirada em arcades clássicos (8-bits).

Integração Completa: Comunicação via Axios com o backend Spring Boot.

Sistema de Ranking Real: Visualização dinâmica dos Top 10 recordes salvos no banco.

UX Melhorada: Fluxo contínuo desde a entrada do nome até o placar de líderes.

🛠️ Tecnologias
Backend
Java 21 & Spring Boot 3.3.8

Spring Data JPA & Hibernate

PostgreSQL 16

Lombok (Produtividade)

Frontend
React (Vite)

Axios (Consumo de API)

CSS Moderno (Fontes Pixeladas e Neon)

📋 Como Rodar o Projeto
1. Backend (Java)
Certifique-se de que o PostgreSQL está rodando e o banco retrogame_db foi criado.
cd quiz-service
mvn spring-boot:run

2. Frontend (React)
Em um novo terminal:
cd quiz-ui
npm install
npm run dev

Acesse http://localhost:5173 no seu navegador.

Método,Endpoint,Função
GET,/api/questions,Retorna as perguntas do quiz
POST,/api/results,Salva o score do jogador
GET,/api/results/ranking,Busca o Top 10 mundial

🎨 Visual
O projeto utiliza a fonte 'Press Start 2P' para garantir a estética de videogame clássico, com botões neon e transições de estado via React.

🏆 Créditos
Desenvolvido como um projeto de estudo Full Stack, focando em integração de sistemas, persistência de dados e experiência do usuário.
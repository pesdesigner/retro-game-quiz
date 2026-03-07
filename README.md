🕹️ Retro-Game Quiz (Microservice)
Um microserviço robusto para gerenciamento de perguntas e resultados de um Quiz com temática de jogos retrô. Desenvolvido com Java 21, Spring Boot e PostgreSQL.

🚀 Funcionalidades (v1.0)
CRUD de Questões: Cadastro, edição, listagem e exclusão de perguntas.

Gerenciamento de Opções: Suporte a múltiplas escolhas usando @ElementCollection.

Sistema de Resultados: Registro de pontuação de jogadores (PlayerResult).

Ranking: Endpoint para retornar o Top 10 melhores pontuações de forma ordenada.

Arquitetura Limpa: Uso de DTOs (Records) para comunicação entre camadas.

🛠️ Tecnologias Utilizadas
Linguagem: Java 21

Framework: Spring Boot 3.4.3

Banco de Dados: PostgreSQL 16

Persistência: Spring Data JPA / Hibernate

Produtividade: Lombok

📋 Como Rodar o Projeto
1. Pré-requisitos
Java 21 (JDK) instalado.

Maven 3.x.

PostgreSQL rodando localmente ou via Docker.

2. Configuração do Banco
Crie um banco de dados chamado retrogame_db e configure o seu arquivo src/main/resources/application.properties:

3. Execução
🛣️ Endpoints Principais
Questões (/api/questions)
Resultados e Ranking (/api/results)
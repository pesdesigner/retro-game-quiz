package com.retrogamequiz.Retro.Game.Quiz.model;

import jakarta.persistence.*;
import java.util.List;
@Entity
@Table(name = "question")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 500)
    private String pergunta;

    @Column(nullable = false)
    private String resposta;

    private String dica;

    private String tipo;

    @ElementCollection
    @CollectionTable(name = "question_options", joinColumns = @JoinColumn(name = "question_id"))
    @Column(name = "option_text")
    private List<String> opcoes;
    private String imageUrl;

    // 1. CONSTRUTOR VAZIO (Essencial para o Hibernate carregar as perguntas do banco)
    public Question() {
    }

    // 2. CONSTRUTOR COMPLETO (Caso você queira instanciar perguntas no seu código)
    public Question(Long id, String pergunta, String resposta, String dica, String tipo, List<String> opcoes) {
        this.id = id;
        this.pergunta = pergunta;
        this.resposta = resposta;
        this.dica = dica;
        this.tipo = tipo;
        this.opcoes = opcoes;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPergunta() {
        return pergunta;
    }

    public void setPergunta(String pergunta) {
        this.pergunta = pergunta;
    }

    public String getResposta() {
        return resposta;
    }

    public void setResposta(String resposta) {
        this.resposta = resposta;
    }

    public String getDica() {
        return dica;
    }

    public void setDica(String dica) {
        this.dica = dica;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public List<String> getOpcoes() {
        return opcoes;
    }

    public void setOpcoes(List<String> opcoes) {
        this.opcoes = opcoes;
    }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}

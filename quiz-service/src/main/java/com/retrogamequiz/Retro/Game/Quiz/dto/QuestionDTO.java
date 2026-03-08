package com.retrogamequiz.Retro.Game.Quiz.dto;

import java.util.List;

public class QuestionDTO {
    private String pergunta;
    private List<String> respostasCorretas; // Facilitando para o Front
    private String dica;
    private String tipo;
    private String imageUrl;
    private List<String> opcoes;

    // Getters e Setters Manuais (Como combinamos)
    public String getPergunta() { return pergunta; }
    public void setPergunta(String pergunta) { this.pergunta = pergunta; }

    public List<String> getRespostasCorretas() { return respostasCorretas; }
    public void setRespostasCorretas(List<String> respostasCorretas) { this.respostasCorretas = respostasCorretas; }

    public String getDica() { return dica; }
    public void setDica(String dica) { this.dica = dica; }

    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public List<String> getOpcoes() { return opcoes; }
    public void setOpcoes(List<String> opcoes) { this.opcoes = opcoes; }
}

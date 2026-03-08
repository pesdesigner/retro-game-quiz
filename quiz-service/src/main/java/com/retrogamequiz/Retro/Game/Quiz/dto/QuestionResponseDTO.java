package com.retrogamequiz.Retro.Game.Quiz.dto;

import com.retrogamequiz.Retro.Game.Quiz.model.Question;

import java.util.List;
public record QuestionResponseDTO(
        Long id,
        String pergunta,
        String resposta,
        String dica,
        String tipo,
        List<String> opcoes,
        String imageUrl
) {
    // Construtor compacto para converter a Entity para o DTO
    public QuestionResponseDTO(Question question) {
        this(
                question.getId(),      // Aqui continua sendo getId() se a Question for @Entity
                question.getPergunta(),
                question.getResposta(),
                question.getDica(),
                question.getTipo(),
                question.getOpcoes(),
                question.getImageUrl()
        );
    }
}

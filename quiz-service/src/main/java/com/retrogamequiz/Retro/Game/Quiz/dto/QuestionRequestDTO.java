package com.retrogamequiz.Retro.Game.Quiz.dto;

import java.util.List;

public record QuestionRequestDTO(
        String pergunta,
        String resposta,
        String dica,
        String tipo,
        List<String> opcoes,
        String imageUrl
) {
}

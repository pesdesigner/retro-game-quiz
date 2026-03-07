package com.retrogamequiz.Retro.Game.Quiz.controller;

import com.retrogamequiz.Retro.Game.Quiz.dto.PlayerScoreRequestDTO;
import com.retrogamequiz.Retro.Game.Quiz.model.PlayerResult;
import com.retrogamequiz.Retro.Game.Quiz.repository.PlayerResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173") // Libera o React para acessar os dados
@RestController
@RequestMapping("/api/results")
public class PlayerResultController {

    @Autowired
    private PlayerResultRepository repository;

    // 1. SALVAR RESULTADO (O jogador acabou o quiz)
    @PostMapping
    public ResponseEntity<PlayerResult> salvarResultado(@RequestBody PlayerScoreRequestDTO dto) {
        PlayerResult result = new PlayerResult();
        result.setPlayerName(dto.playerName());
        result.setScore(dto.score());
        // O playedAt já é preenchido automaticamente na Entity

        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(result));
    }

    // 2. RANKING (Top 10 melhores jogadores)
    @GetMapping("/ranking")
    public List<PlayerResult> getTop10() {
        // O Spring Data JPA permite criar métodos mágicos no Repository para isso
        return repository.findTop10ByOrderByScoreDesc();
    }
}

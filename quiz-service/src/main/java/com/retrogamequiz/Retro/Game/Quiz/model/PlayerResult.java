package com.retrogamequiz.Retro.Game.Quiz.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "player_results")
public class PlayerResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String playerName;
    private Integer score;

    private LocalDateTime playedAt = LocalDateTime.now();

    public PlayerResult() {
    }

    // 2. CONSTRUTOR COMPLETO (Para seu uso no código)
    public PlayerResult(Long id, String playerName, Integer score, LocalDateTime playedAt) {
        this.id = id;
        this.playerName = playerName;
        this.score = score;
        this.playedAt = playedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPlayerName() {
        return playerName;
    }

    public void setPlayerName(String playerName) {
        this.playerName = playerName;
    }

    public Integer getScore() {
        return score;
    }

    public void setScore(Integer score) {
        this.score = score;
    }

    public LocalDateTime getPlayedAt() {
        return playedAt;
    }

    public void setPlayedAt(LocalDateTime playedAt) {
        this.playedAt = playedAt;
    }
}

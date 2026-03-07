package com.retrogamequiz.Retro.Game.Quiz.repository;

import com.retrogamequiz.Retro.Game.Quiz.model.PlayerResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlayerResultRepository extends JpaRepository<PlayerResult, Long> {
    // A mágica do Spring Data: ele entende o nome do método e cria o SQL sozinho!
    List<PlayerResult> findTop10ByOrderByScoreDesc();
}

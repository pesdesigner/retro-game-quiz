package com.retrogamequiz.Retro.Game.Quiz.controller;

import com.retrogamequiz.Retro.Game.Quiz.dto.QuestionRequestDTO;
import com.retrogamequiz.Retro.Game.Quiz.dto.QuestionResponseDTO;
import com.retrogamequiz.Retro.Game.Quiz.model.Question;
import com.retrogamequiz.Retro.Game.Quiz.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173") // Libera o React para acessar os dados
@RestController
@RequestMapping("api/questions")
public class QuestionController {
    @Autowired
    private QuestionRepository repository;

    @GetMapping
    public ResponseEntity<List<QuestionResponseDTO>> buscarTodas() {
        List<Question> perguntas = repository.findAll();

        // Transformamos a lista de Entidades em uma lista de DTOs (Records)
        List<QuestionResponseDTO> dtos = perguntas.stream()
                .map(QuestionResponseDTO::new) // Usa o construtor do Record que criamos
                .toList();

        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<QuestionResponseDTO> buscarPorId(@PathVariable Long id) {
        return repository.findById(id)
                .map(QuestionResponseDTO::new)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 2. CADASTRAR (CREATE)
    @PostMapping
    public ResponseEntity<QuestionResponseDTO> cadastrar(@RequestBody QuestionRequestDTO dto) {
        Question novaQuestao = new Question();
        // Como o Lombok "falhou", use os seus setters manuais aqui:
        novaQuestao.setPergunta(dto.pergunta());
        novaQuestao.setResposta(dto.resposta());
        novaQuestao.setDica(dto.dica());
        novaQuestao.setTipo(dto.tipo());
        novaQuestao.setOpcoes(dto.opcoes());

        Question salva = repository.save(novaQuestao);
        return ResponseEntity.status(HttpStatus.CREATED).body(new QuestionResponseDTO(salva));
    }

    // 3. ATUALIZAR (UPDATE)
    @PutMapping("/{id}")
    public ResponseEntity<QuestionResponseDTO> atualizar(@PathVariable Long id, @RequestBody QuestionRequestDTO dto) {
        return repository.findById(id).map(questaoExistente -> {
            questaoExistente.setPergunta(dto.pergunta());
            questaoExistente.setResposta(dto.resposta());
            questaoExistente.setDica(dto.dica());
            questaoExistente.setTipo(dto.tipo());
            questaoExistente.setOpcoes(dto.opcoes());
            return ResponseEntity.ok(new QuestionResponseDTO(repository.save(questaoExistente)));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 4. EXCLUIR (DELETE)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }


}

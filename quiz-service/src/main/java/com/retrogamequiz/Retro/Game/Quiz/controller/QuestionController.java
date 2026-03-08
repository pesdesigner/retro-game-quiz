package com.retrogamequiz.Retro.Game.Quiz.controller;

import com.retrogamequiz.Retro.Game.Quiz.dto.QuestionDTO;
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
        novaQuestao.setImageUrl(dto.imageUrl());

        Question salva = repository.save(novaQuestao);
        return ResponseEntity.status(HttpStatus.CREATED).body(new QuestionResponseDTO(salva));
    }

    // 3. ATUALIZAR (UPDATE)
    @PutMapping("/{id}")
    public ResponseEntity<Question> updateQuestion(@PathVariable Long id, @RequestBody QuestionDTO dto) {
        return repository.findById(id).map(q -> {
            q.setPergunta(dto.getPergunta());
            q.setDica(dto.getDica());
            q.setTipo(dto.getTipo());
            q.setImageUrl(dto.getImageUrl());
            q.setOpcoes(dto.getOpcoes());

            // Lógica de negócio: Juntar as respostas com vírgula
            if (dto.getRespostasCorretas() != null) {
                q.setResposta(String.join(",", dto.getRespostasCorretas()));
            }

            Question updated = repository.save(q);
            return ResponseEntity.ok(updated);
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

    @PostMapping("/bulk")
    public ResponseEntity<String> bulkCreate(@RequestBody List<QuestionDTO> dtos) {
        List<Question> entities = dtos.stream().map(dto -> {
            Question q = new Question();
            q.setPergunta(dto.getPergunta());
            q.setDica(dto.getDica());
            q.setTipo(dto.getTipo());
            q.setImageUrl(dto.getImageUrl());
            q.setOpcoes(dto.getOpcoes());

            // Lógica de negócio: Juntar as respostas com vírgula
            if (dto.getRespostasCorretas() != null) {
                q.setResposta(String.join(",", dto.getRespostasCorretas()));
            }

            return q;
        }).toList();

        repository.saveAll(entities);
        return ResponseEntity.ok("Questões importadas com sucesso!");
    }


}


package br.com.clinica.controller;

import br.com.clinica.model.Medico;
import br.com.clinica.repository.MedicoRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/medicos")
public class MedicoController {

    private final MedicoRepository medicoRepository;

    public MedicoController(MedicoRepository medicoRepository) {
        this.medicoRepository = medicoRepository;
    }

    // Cadastrar médico
    @PostMapping
    public Medico cadastrar(@RequestBody Medico medico) {
        return medicoRepository.save(medico);
    }

    // Listar médicos
    @GetMapping
    public Iterable<Medico> listar() {
        return medicoRepository.findAll();
    }

    // Buscar médico por ID
    @GetMapping("/{id}")
    public ResponseEntity<Medico> buscarPorId(@PathVariable String id) {
        return medicoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Atualizar médico
    @PutMapping("/{id}")
    public ResponseEntity<Medico> atualizar(
            @PathVariable String id,
            @RequestBody Medico medico) {

        if (!medicoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        medico.setId(id);

        return ResponseEntity.ok(medicoRepository.save(medico));
    }

    // Excluir médico
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable String id) {

        if (!medicoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        medicoRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}


package br.com.clinica.controller;

import br.com.clinica.model.Paciente;
import br.com.clinica.repository.PacienteRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/pacientes")
public class PacienteController {

    private final PacienteRepository pacienteRepository;

    public PacienteController(PacienteRepository pacienteRepository) {
        this.pacienteRepository = pacienteRepository;
    }

    // Cadastrar paciente
    @PostMapping
    public Paciente cadastrar(@RequestBody Paciente paciente) {
        return pacienteRepository.save(paciente);
    }

    // Listar pacientes
    @GetMapping
    public Iterable<Paciente> listar() {
        return pacienteRepository.findAll();
    }

    // Buscar paciente por ID
    @GetMapping("/{id}")
    public ResponseEntity<Paciente> buscarPorId(@PathVariable String id) {
        return pacienteRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Atualizar paciente
    @PutMapping("/{id}")
    public ResponseEntity<Paciente> atualizar(
            @PathVariable String id,
            @RequestBody Paciente paciente) {

        if (!pacienteRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        paciente.setId(id);

        return ResponseEntity.ok(pacienteRepository.save(paciente));
    }

    // Excluir paciente
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable String id) {

        if (!pacienteRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        pacienteRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}

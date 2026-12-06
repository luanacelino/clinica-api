
package br.com.clinica.controller;

import br.com.clinica.model.Consulta;
import br.com.clinica.repository.ConsultaRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/consultas")
public class ConsultaController {

    private final ConsultaRepository consultaRepository;

    public ConsultaController(ConsultaRepository consultaRepository) {
        this.consultaRepository = consultaRepository;
    }

    // Cadastrar consulta
    @PostMapping
    public Consulta cadastrar(@RequestBody Consulta consulta) {
        return consultaRepository.save(consulta);
    }

    // Listar consultas
    @GetMapping
    public Iterable<Consulta> listar() {
        return consultaRepository.findAll();
    }

    // Buscar consulta por ID
    @GetMapping("/{id}")
    public ResponseEntity<Consulta> buscarPorId(@PathVariable String id) {
        return consultaRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Atualizar consulta
    @PutMapping("/{id}")
    public ResponseEntity<Consulta> atualizar(
            @PathVariable String id,
            @RequestBody Consulta consulta) {

        if (!consultaRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        consulta.setId(id);

        return ResponseEntity.ok(consultaRepository.save(consulta));
    }

    // Excluir consulta
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable String id) {

        if (!consultaRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        consultaRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}

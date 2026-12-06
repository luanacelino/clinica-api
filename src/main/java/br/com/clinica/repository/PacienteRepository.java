
package br.com.clinica.repository;

import org.springframework.data.repository.CrudRepository;
import br.com.clinica.model.Paciente;

public interface PacienteRepository extends CrudRepository<Paciente, String> {

}

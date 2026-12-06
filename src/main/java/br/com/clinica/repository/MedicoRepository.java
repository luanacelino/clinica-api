
package br.com.clinica.repository;

import org.springframework.data.repository.CrudRepository;
import br.com.clinica.model.Medico;

public interface MedicoRepository extends CrudRepository<Medico, String> {

}

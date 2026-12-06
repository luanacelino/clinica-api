
const API_URL = "http://localhost:8080";

// ==========================================
// NAVEGAÇÃO ENTRE AS SEÇÕES
// ==========================================

function mostrarSecao(secao) {

    const secoes = document.querySelectorAll("main section");

    secoes.forEach(function(item) {
        item.style.display = "none";
    });

    document.getElementById(secao).style.display = "block";

    // Atualiza os dados ao abrir cada seção
    if (secao === "pacientes") {
        listarPacientes();
    }

    if (secao === "medicos") {
        listarMedicos();
    }

    if (secao === "consultas") {
        listarConsultas();
    }
}


// ==========================================
// CRUD DE PACIENTES
// ==========================================

// Listar pacientes
function listarPacientes() {

    fetch(`${API_URL}/pacientes`)
        .then(response => response.json())
        .then(pacientes => {

            const lista = document.getElementById("listaPacientes");

            if (pacientes.length === 0) {
                lista.innerHTML = "<p>Nenhum paciente cadastrado.</p>";
                return;
            }

            lista.innerHTML = "";

            pacientes.forEach(paciente => {

                lista.innerHTML += `
                    <div class="registro">
                        <h3>${paciente.nome}</h3>

                        <p><strong>CPF:</strong> ${paciente.cpf}</p>
                        <p><strong>Telefone:</strong> ${paciente.telefone}</p>
                        <p><strong>Data de nascimento:</strong> ${paciente.dataNascimento}</p>

                        <button onclick="editarPaciente('${paciente.id}')">
                            Editar
                        </button>

                        <button onclick="excluirPaciente('${paciente.id}')">
                            Excluir
                        </button>
                    </div>
                `;
            });

        })
        .catch(error => {
            console.error("Erro ao buscar pacientes:", error);
        });
}


// Exibir formulário de cadastro de paciente
function mostrarFormularioPaciente() {

    const formulario = document.getElementById("formularioPaciente");

    formulario.innerHTML = `
        <div class="registro">
            <h3>Cadastrar paciente</h3>

            <form onsubmit="cadastrarPaciente(event)">

                <p>Nome:</p>
                <input type="text" id="nomePaciente" required>

                <p>CPF:</p>
                <input type="text" id="cpfPaciente" required>

                <p>Telefone:</p>
                <input type="text" id="telefonePaciente" required>

                <p>Data de nascimento:</p>
                <input type="date" id="dataNascimentoPaciente" required>

                <br><br>

                <button type="submit">Salvar paciente</button>

                <button type="button" onclick="fecharFormularioPaciente()">
                    Cancelar
                </button>

            </form>
        </div>
    `;
}


// Fechar formulário de paciente
function fecharFormularioPaciente() {
    document.getElementById("formularioPaciente").innerHTML = "";
}


// Cadastrar paciente
function cadastrarPaciente(event) {

    event.preventDefault();

    const paciente = {
        nome: document.getElementById("nomePaciente").value,
        cpf: document.getElementById("cpfPaciente").value,
        telefone: document.getElementById("telefonePaciente").value,
        dataNascimento: document.getElementById("dataNascimentoPaciente").value
    };

    fetch(`${API_URL}/pacientes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(paciente)
    })
        .then(response => {

            if (!response.ok) {
                throw new Error("Não foi possível cadastrar o paciente.");
            }

            return response.json();
        })
        .then(data => {

            alert("Paciente cadastrado com sucesso!");

            fecharFormularioPaciente();

            listarPacientes();

        })
        .catch(error => {
            console.error("Erro ao cadastrar paciente:", error);
            alert("Erro ao cadastrar paciente.");
        });
}


// Buscar paciente e exibir formulário de edição
function editarPaciente(id) {

    fetch(`${API_URL}/pacientes/${id}`)
        .then(response => {

            if (!response.ok) {
                throw new Error("Não foi possível buscar o paciente.");
            }

            return response.json();
        })
        .then(paciente => {

            const formulario = document.getElementById("formularioPaciente");

            formulario.innerHTML = `
                <div class="registro">
                    <h3>Editar paciente</h3>

                    <form onsubmit="atualizarPaciente(event, '${paciente.id}')">

                        <p>Nome:</p>
                        <input type="text" id="nomePaciente"
                            value="${paciente.nome}" required>

                        <p>CPF:</p>
                        <input type="text" id="cpfPaciente"
                            value="${paciente.cpf}" required>

                        <p>Telefone:</p>
                        <input type="text" id="telefonePaciente"
                            value="${paciente.telefone}" required>

                        <p>Data de nascimento:</p>
                        <input type="date" id="dataNascimentoPaciente"
                            value="${paciente.dataNascimento}" required>

                        <br><br>

                        <button type="submit">Salvar alterações</button>

                        <button type="button" onclick="fecharFormularioPaciente()">
                            Cancelar
                        </button>

                    </form>
                </div>
            `;
        })
        .catch(error => {
            console.error("Erro ao buscar paciente:", error);
            alert("Erro ao carregar os dados do paciente.");
        });
}


// Atualizar paciente
function atualizarPaciente(event, id) {

    event.preventDefault();

    const paciente = {
        nome: document.getElementById("nomePaciente").value,
        cpf: document.getElementById("cpfPaciente").value,
        telefone: document.getElementById("telefonePaciente").value,
        dataNascimento: document.getElementById("dataNascimentoPaciente").value
    };

    fetch(`${API_URL}/pacientes/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(paciente)
    })
        .then(response => {

            if (!response.ok) {
                throw new Error("Não foi possível atualizar o paciente.");
            }

            return response.json();
        })
        .then(data => {

            alert("Paciente atualizado com sucesso!");

            fecharFormularioPaciente();

            listarPacientes();

        })
        .catch(error => {
            console.error("Erro ao atualizar paciente:", error);
            alert("Erro ao atualizar paciente.");
        });
}


// Excluir paciente
function excluirPaciente(id) {

    const confirmar = confirm("Deseja realmente excluir este paciente?");

    if (confirmar) {

        fetch(`${API_URL}/pacientes/${id}`, {
            method: "DELETE"
        })
            .then(response => {

                if (!response.ok) {
                    throw new Error("Não foi possível excluir o paciente.");
                }

                alert("Paciente excluído com sucesso!");

                listarPacientes();

            })
            .catch(error => {
                console.error("Erro ao excluir paciente:", error);
                alert("Erro ao excluir paciente.");
            });
    }
}


// ==========================================
// CRUD DE MÉDICOS
// ==========================================

// Listar médicos
function listarMedicos() {

    fetch(`${API_URL}/medicos`)
        .then(response => response.json())
        .then(medicos => {

            const lista = document.getElementById("listaMedicos");

            if (medicos.length === 0) {
                lista.innerHTML = "<p>Nenhum médico cadastrado.</p>";
                return;
            }

            lista.innerHTML = "";

            medicos.forEach(medico => {

                lista.innerHTML += `
                    <div class="registro">
                        <h3>${medico.nome}</h3>

                        <p><strong>CRM:</strong> ${medico.crm}</p>
                        <p><strong>Especialidade:</strong> ${medico.especialidade}</p>
                        <p><strong>Telefone:</strong> ${medico.telefone}</p>

                        <button onclick="editarMedico('${medico.id}')">
                            Editar
                        </button>

                        <button onclick="excluirMedico('${medico.id}')">
                            Excluir
                        </button>
                    </div>
                `;
            });

        })
        .catch(error => {
            console.error("Erro ao buscar médicos:", error);
        });
}


// Exibir formulário de cadastro de médico
function mostrarFormularioMedico() {

    const formulario = document.getElementById("formularioMedico");

    formulario.innerHTML = `
        <div class="registro">
            <h3>Cadastrar médico</h3>

            <form onsubmit="cadastrarMedico(event)">

                <p>Nome:</p>
                <input type="text" id="nomeMedico" required>

                <p>CRM:</p>
                <input type="text" id="crmMedico" required>

                <p>Especialidade:</p>
                <input type="text" id="especialidadeMedico" required>

                <p>Telefone:</p>
                <input type="text" id="telefoneMedico" required>

                <br><br>

                <button type="submit">Salvar médico</button>

                <button type="button" onclick="fecharFormularioMedico()">
                    Cancelar
                </button>

            </form>
        </div>
    `;
}


// Fechar formulário de médico
function fecharFormularioMedico() {
    document.getElementById("formularioMedico").innerHTML = "";
}


// Cadastrar médico
function cadastrarMedico(event) {

    event.preventDefault();

    const medico = {
        nome: document.getElementById("nomeMedico").value,
        crm: document.getElementById("crmMedico").value,
        especialidade: document.getElementById("especialidadeMedico").value,
        telefone: document.getElementById("telefoneMedico").value
    };

    fetch(`${API_URL}/medicos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(medico)
    })
        .then(response => {

            if (!response.ok) {
                throw new Error("Não foi possível cadastrar o médico.");
            }

            return response.json();
        })
        .then(data => {

            alert("Médico cadastrado com sucesso!");

            fecharFormularioMedico();

            listarMedicos();

        })
        .catch(error => {
            console.error("Erro ao cadastrar médico:", error);
            alert("Erro ao cadastrar médico.");
        });
}


// Buscar médico e exibir formulário de edição
function editarMedico(id) {

    fetch(`${API_URL}/medicos/${id}`)
        .then(response => {

            if (!response.ok) {
                throw new Error("Não foi possível buscar o médico.");
            }

            return response.json();
        })
        .then(medico => {

            const formulario = document.getElementById("formularioMedico");

            formulario.innerHTML = `
                <div class="registro">
                    <h3>Editar médico</h3>

                    <form onsubmit="atualizarMedico(event, '${medico.id}')">

                        <p>Nome:</p>
                        <input type="text" id="nomeMedico"
                            value="${medico.nome}" required>

                        <p>CRM:</p>
                        <input type="text" id="crmMedico"
                            value="${medico.crm}" required>

                        <p>Especialidade:</p>
                        <input type="text" id="especialidadeMedico"
                            value="${medico.especialidade}" required>

                        <p>Telefone:</p>
                        <input type="text" id="telefoneMedico"
                            value="${medico.telefone}" required>

                        <br><br>

                        <button type="submit">Salvar alterações</button>

                        <button type="button" onclick="fecharFormularioMedico()">
                            Cancelar
                        </button>

                    </form>
                </div>
            `;
        })
        .catch(error => {
            console.error("Erro ao buscar médico:", error);
            alert("Erro ao carregar os dados do médico.");
        });
}


// Atualizar médico
function atualizarMedico(event, id) {

    event.preventDefault();

    const medico = {
        nome: document.getElementById("nomeMedico").value,
        crm: document.getElementById("crmMedico").value,
        especialidade: document.getElementById("especialidadeMedico").value,
        telefone: document.getElementById("telefoneMedico").value
    };

    fetch(`${API_URL}/medicos/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(medico)
    })
        .then(response => {

            if (!response.ok) {
                throw new Error("Não foi possível atualizar o médico.");
            }

            return response.json();
        })
        .then(data => {

            alert("Médico atualizado com sucesso!");

            fecharFormularioMedico();

            listarMedicos();

        })
        .catch(error => {
            console.error("Erro ao atualizar médico:", error);
            alert("Erro ao atualizar médico.");
        });
}


// Excluir médico
function excluirMedico(id) {

    const confirmar = confirm("Deseja realmente excluir este médico?");

    if (confirmar) {

        fetch(`${API_URL}/medicos/${id}`, {
            method: "DELETE"
        })
            .then(response => {

                if (!response.ok) {
                    throw new Error("Não foi possível excluir o médico.");
                }

                alert("Médico excluído com sucesso!");

                listarMedicos();

            })
            .catch(error => {
                console.error("Erro ao excluir médico:", error);
                alert("Erro ao excluir médico.");
            });
    }
}


// ==========================================
// CRUD DE CONSULTAS
// ==========================================

// Listar consultas
function listarConsultas() {

    fetch(`${API_URL}/consultas`)
        .then(response => response.json())
        .then(consultas => {

            const lista = document.getElementById("listaConsultas");

            if (consultas.length === 0) {
                lista.innerHTML = "<p>Nenhuma consulta cadastrada.</p>";
                return;
            }

            lista.innerHTML = "";

            consultas.forEach(consulta => {

                lista.innerHTML += `
                    <div class="registro">
                        <h3>Consulta ${consulta.id}</h3>

                        <p><strong>Paciente:</strong> ${consulta.pacienteId}</p>
                        <p><strong>Médico:</strong> ${consulta.medicoId}</p>
                        <p><strong>Data:</strong> ${consulta.data}</p>
                        <p><strong>Horário:</strong> ${consulta.horario}</p>
                        <p><strong>Status:</strong> ${consulta.status}</p>

                        <button onclick="editarConsulta('${consulta.id}')">
                            Editar
                        </button>

                        <button onclick="excluirConsulta('${consulta.id}')">
                            Excluir
                        </button>
                    </div>
                `;
            });

        })
        .catch(error => {
            console.error("Erro ao buscar consultas:", error);
        });
}


// Exibir formulário de cadastro de consulta
function mostrarFormularioConsulta() {

    const formulario = document.getElementById("formularioConsulta");

    formulario.innerHTML = `
        <div class="registro">
            <h3>Cadastrar consulta</h3>

            <form onsubmit="cadastrarConsulta(event)">

                <p>ID do paciente:</p>
                <input type="text" id="pacienteIdConsulta" required>

                <p>ID do médico:</p>
                <input type="text" id="medicoIdConsulta" required>

                <p>Data:</p>
                <input type="date" id="dataConsulta" required>

                <p>Horário:</p>
                <input type="time" id="horarioConsulta" required>

                <p>Status:</p>
                <input type="text" id="statusConsulta" required>

                <br><br>

                <button type="submit">Salvar consulta</button>

                <button type="button" onclick="fecharFormularioConsulta()">
                    Cancelar
                </button>

            </form>
        </div>
    `;
}


// Fechar formulário de consulta
function fecharFormularioConsulta() {
    document.getElementById("formularioConsulta").innerHTML = "";
}


// Cadastrar consulta
function cadastrarConsulta(event) {

    event.preventDefault();

    const consulta = {
        pacienteId: document.getElementById("pacienteIdConsulta").value,
        medicoId: document.getElementById("medicoIdConsulta").value,
        data: document.getElementById("dataConsulta").value,
        horario: document.getElementById("horarioConsulta").value,
        status: document.getElementById("statusConsulta").value
    };

    fetch(`${API_URL}/consultas`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(consulta)
    })
        .then(response => {

            if (!response.ok) {
                throw new Error("Não foi possível cadastrar a consulta.");
            }

            return response.json();
        })
        .then(data => {

            alert("Consulta cadastrada com sucesso!");

            fecharFormularioConsulta();

            listarConsultas();

        })
        .catch(error => {
            console.error("Erro ao cadastrar consulta:", error);
            alert("Erro ao cadastrar consulta.");
        });
}


// Buscar consulta e exibir formulário de edição
function editarConsulta(id) {

    fetch(`${API_URL}/consultas/${id}`)
        .then(response => {

            if (!response.ok) {
                throw new Error("Não foi possível buscar a consulta.");
            }

            return response.json();
        })
        .then(consulta => {

            const formulario = document.getElementById("formularioConsulta");

            formulario.innerHTML = `
                <div class="registro">
                    <h3>Editar consulta</h3>

                    <form onsubmit="atualizarConsulta(event, '${consulta.id}')">

                        <p>ID do paciente:</p>
                        <input type="text" id="pacienteIdConsulta"
                            value="${consulta.pacienteId}" required>

                        <p>ID do médico:</p>
                        <input type="text" id="medicoIdConsulta"
                            value="${consulta.medicoId}" required>

                        <p>Data:</p>
                        <input type="date" id="dataConsulta"
                            value="${consulta.data}" required>

                        <p>Horário:</p>
                        <input type="time" id="horarioConsulta"
                            value="${consulta.horario}" required>

                        <p>Status:</p>
                        <input type="text" id="statusConsulta"
                            value="${consulta.status}" required>

                        <br><br>

                        <button type="submit">Salvar alterações</button>

                        <button type="button" onclick="fecharFormularioConsulta()">
                            Cancelar
                        </button>

                    </form>
                </div>
            `;
        })
        .catch(error => {
            console.error("Erro ao buscar consulta:", error);
            alert("Erro ao carregar os dados da consulta.");
        });
}


// Atualizar consulta
function atualizarConsulta(event, id) {

    event.preventDefault();

    const consulta = {
        pacienteId: document.getElementById("pacienteIdConsulta").value,
        medicoId: document.getElementById("medicoIdConsulta").value,
        data: document.getElementById("dataConsulta").value,
        horario: document.getElementById("horarioConsulta").value,
        status: document.getElementById("statusConsulta").value
    };

    fetch(`${API_URL}/consultas/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(consulta)
    })
        .then(response => {

            if (!response.ok) {
                throw new Error("Não foi possível atualizar a consulta.");
            }

            return response.json();
        })
        .then(data => {

            alert("Consulta atualizada com sucesso!");

            fecharFormularioConsulta();

            listarConsultas();

        })
        .catch(error => {
            console.error("Erro ao atualizar consulta:", error);
            alert("Erro ao atualizar consulta.");
        });
}


// Excluir consulta
function excluirConsulta(id) {

    const confirmar = confirm("Deseja realmente excluir esta consulta?");

    if (confirmar) {

        fetch(`${API_URL}/consultas/${id}`, {
            method: "DELETE"
        })
            .then(response => {

                if (!response.ok) {
                    throw new Error("Não foi possível excluir a consulta.");
                }

                alert("Consulta excluída com sucesso!");

                listarConsultas();

            })
            .catch(error => {
                console.error("Erro ao excluir consulta:", error);
                alert("Erro ao excluir consulta.");
            });
    }
}

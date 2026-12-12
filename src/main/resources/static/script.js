
const API_URL = "http://localhost:8080";


// ======================================
// NAVEGAÇÃO
// ======================================

function mostrarSecao(secao) {

    document.querySelectorAll(".secao").forEach(elemento => {
        elemento.style.display = "none";
    });

    document.getElementById(secao).style.display = "block";

    if (secao === "pacientes") listarPacientes();
    if (secao === "medicos") listarMedicos();
    if (secao === "consultas") listarConsultas();
}


// ======================================
// PACIENTES
// ======================================

function listarPacientes() {

    fetch(`${API_URL}/pacientes`)
    .then(res => res.json())
    .then(pacientes => {

        let lista = document.getElementById("listaPacientes");
        lista.innerHTML = "";

        pacientes.forEach(paciente => {

            lista.innerHTML += `
                <div class="item">
                    <h3>${paciente.nome}</h3>
                    <p>CPF: ${paciente.cpf}</p>
                    <p>Telefone: ${paciente.telefone}</p>
                    <p>Data de nascimento: ${paciente.dataNascimento}</p>

                    <button onclick="editarPaciente('${paciente.id}')">Editar</button>
                    <button onclick="excluirPaciente('${paciente.id}')">Excluir</button>
                </div>
            `;

        });

    })
    .catch(erro => console.log("Erro ao listar pacientes:", erro));
}


function mostrarFormularioPaciente(paciente = null) {

    document.getElementById("formularioPaciente").innerHTML = `

        <form onsubmit="${paciente ? `atualizarPaciente(event, '${paciente.id}')` : 'cadastrarPaciente(event)'}">

            <label>Nome:</label>
            <input type="text" id="nomePaciente" value="${paciente ? paciente.nome : ''}" required>

            <label>CPF:</label>
            <input type="text" id="cpfPaciente" value="${paciente ? paciente.cpf : ''}" required>

            <label>Telefone:</label>
            <input type="text" id="telefonePaciente" value="${paciente ? paciente.telefone : ''}" required>

            <label>Data de nascimento:</label>
            <input type="date" id="dataNascimentoPaciente" value="${paciente ? paciente.dataNascimento : ''}" required>

            <button type="submit">${paciente ? "Atualizar" : "Cadastrar"}</button>
            <button type="button" onclick="fecharFormularioPaciente()">Cancelar</button>

        </form>
    `;
}


function fecharFormularioPaciente() {
    document.getElementById("formularioPaciente").innerHTML = "";
}


function cadastrarPaciente(event) {

    event.preventDefault();

    let paciente = {
        nome: document.getElementById("nomePaciente").value,
        cpf: document.getElementById("cpfPaciente").value,
        telefone: document.getElementById("telefonePaciente").value,
        dataNascimento: document.getElementById("dataNascimentoPaciente").value
    };

    fetch(`${API_URL}/pacientes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente)
    })
    .then(res => res.json())
    .then(() => {
        fecharFormularioPaciente();
        listarPacientes();
    })
    .catch(erro => console.log("Erro ao cadastrar paciente:", erro));
}


function editarPaciente(id) {

    fetch(`${API_URL}/pacientes/${id}`)
    .then(res => res.json())
    .then(paciente => mostrarFormularioPaciente(paciente))
    .catch(erro => console.log("Erro ao buscar paciente:", erro));
}


function atualizarPaciente(event, id) {

    event.preventDefault();

    let paciente = {
        nome: document.getElementById("nomePaciente").value,
        cpf: document.getElementById("cpfPaciente").value,
        telefone: document.getElementById("telefonePaciente").value,
        dataNascimento: document.getElementById("dataNascimentoPaciente").value
    };

    fetch(`${API_URL}/pacientes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente)
    })
    .then(res => res.json())
    .then(() => {
        fecharFormularioPaciente();
        listarPacientes();
    })
    .catch(erro => console.log("Erro ao atualizar paciente:", erro));
}


function excluirPaciente(id) {

    if (confirm("Deseja excluir este paciente?")) {

        fetch(`${API_URL}/pacientes/${id}`, {
            method: "DELETE"
        })
        .then(() => listarPacientes())
        .catch(erro => console.log("Erro ao excluir paciente:", erro));
    }
}


// ======================================
// MÉDICOS
// ======================================

function listarMedicos() {

    fetch(`${API_URL}/medicos`)
    .then(res => res.json())
    .then(medicos => {

        let lista = document.getElementById("listaMedicos");
        lista.innerHTML = "";

        medicos.forEach(medico => {

            lista.innerHTML += `
                <div class="item">
                    <h3>${medico.nome}</h3>
                    <p>CRM: ${medico.crm}</p>
                    <p>Especialidade: ${medico.especialidade}</p>
                    <p>Telefone: ${medico.telefone}</p>

                    <button onclick="editarMedico('${medico.id}')">Editar</button>
                    <button onclick="excluirMedico('${medico.id}')">Excluir</button>
                </div>
            `;

        });

    })
    .catch(erro => console.log("Erro ao listar médicos:", erro));
}


function mostrarFormularioMedico(medico = null) {

    document.getElementById("formularioMedico").innerHTML = `

        <form onsubmit="${medico ? `atualizarMedico(event, '${medico.id}')` : 'cadastrarMedico(event)'}">

            <label>Nome:</label>
            <input type="text" id="nomeMedico" value="${medico ? medico.nome : ''}" required>

            <label>CRM:</label>
            <input type="text" id="crmMedico" value="${medico ? medico.crm : ''}" required>

            <label>Especialidade:</label>
            <input type="text" id="especialidadeMedico" value="${medico ? medico.especialidade : ''}" required>

            <label>Telefone:</label>
            <input type="text" id="telefoneMedico" value="${medico ? medico.telefone : ''}" required>

            <button type="submit">${medico ? "Atualizar" : "Cadastrar"}</button>
            <button type="button" onclick="fecharFormularioMedico()">Cancelar</button>

        </form>
    `;
}


function fecharFormularioMedico() {
    document.getElementById("formularioMedico").innerHTML = "";
}


function cadastrarMedico(event) {

    event.preventDefault();

    let medico = {
        nome: document.getElementById("nomeMedico").value,
        crm: document.getElementById("crmMedico").value,
        especialidade: document.getElementById("especialidadeMedico").value,
        telefone: document.getElementById("telefoneMedico").value
    };

    fetch(`${API_URL}/medicos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(medico)
    })
    .then(res => res.json())
    .then(() => {
        fecharFormularioMedico();
        listarMedicos();
    })
    .catch(erro => console.log("Erro ao cadastrar médico:", erro));
}


function editarMedico(id) {

    fetch(`${API_URL}/medicos/${id}`)
    .then(res => res.json())
    .then(medico => mostrarFormularioMedico(medico))
    .catch(erro => console.log("Erro ao buscar médico:", erro));
}


function atualizarMedico(event, id) {

    event.preventDefault();

    let medico = {
        nome: document.getElementById("nomeMedico").value,
        crm: document.getElementById("crmMedico").value,
        especialidade: document.getElementById("especialidadeMedico").value,
        telefone: document.getElementById("telefoneMedico").value
    };

    fetch(`${API_URL}/medicos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(medico)
    })
    .then(res => res.json())
    .then(() => {
        fecharFormularioMedico();
        listarMedicos();
    })
    .catch(erro => console.log("Erro ao atualizar médico:", erro));
}


function excluirMedico(id) {

    if (confirm("Deseja excluir este médico?")) {

        fetch(`${API_URL}/medicos/${id}`, {
            method: "DELETE"
        })
        .then(() => listarMedicos())
        .catch(erro => console.log("Erro ao excluir médico:", erro));
    }
}


// ======================================
// CONSULTAS
// ======================================

function listarConsultas() {

    fetch(`${API_URL}/consultas`)
    .then(res => res.json())
    .then(consultas => {

        let lista = document.getElementById("listaConsultas");
        lista.innerHTML = "";

        consultas.forEach(consulta => {

            lista.innerHTML += `
                <div class="item">
                    <h3>Consulta</h3>

                    <p>Paciente: ${consulta.pacienteNome}</p>
                    <p>Médico: ${consulta.medicoNome}</p>
                    <p>Data: ${consulta.data}</p>
                    <p>Horário: ${consulta.horario}</p>
                    <p>Status: ${consulta.status}</p>

                    <button onclick="editarConsulta('${consulta.id}')">Editar</button>
                    <button onclick="excluirConsulta('${consulta.id}')">Excluir</button>
                </div>
            `;

        });

    })
    .catch(erro => console.log("Erro ao listar consultas:", erro));
}


// ======================================
// FORMULÁRIO DE CONSULTA
// ======================================

function mostrarFormularioConsulta(consulta = null) {

    Promise.all([
        fetch(`${API_URL}/pacientes`).then(res => res.json()),
        fetch(`${API_URL}/medicos`).then(res => res.json())
    ])
    .then(([pacientes, medicos]) => {

        // Sugestões dos pacientes cadastrados
        let opcoesPacientes = pacientes.map(paciente => `
            <option value="${paciente.nome}">
        `).join("");

        // Sugestões dos médicos cadastrados
        let opcoesMedicos = medicos.map(medico => `
            <option value="${medico.nome}">
        `).join("");

        document.getElementById("formularioConsulta").innerHTML = `

            <form onsubmit="${consulta ? `atualizarConsulta(event, '${consulta.id}')` : 'cadastrarConsulta(event)'}">

                <h3>${consulta ? "Editar consulta" : "Cadastrar consulta"}</h3>

                <label>Nome do paciente:</label>
                <input
                    type="text"
                    id="pacienteNomeConsulta"
                    list="listaPacientesConsulta"
                    placeholder="Digite o nome do paciente"
                    value="${consulta ? consulta.pacienteNome : ''}"
                    required
                >

                <datalist id="listaPacientesConsulta">
                    ${opcoesPacientes}
                </datalist>

                <label>Nome do médico:</label>
                <input
                    type="text"
                    id="medicoNomeConsulta"
                    list="listaMedicosConsulta"
                    placeholder="Digite o nome do médico"
                    value="${consulta ? consulta.medicoNome : ''}"
                    required
                >

                <datalist id="listaMedicosConsulta">
                    ${opcoesMedicos}
                </datalist>

                <label>Data:</label>
                <input
                    type="date"
                    id="dataConsulta"
                    value="${consulta ? consulta.data : ''}"
                    required
                >

                <label>Horário:</label>
                <input
                    type="time"
                    id="horarioConsulta"
                    value="${consulta ? consulta.horario : ''}"
                    required
                >

                <label>Status:</label>
                <input
                    type="text"
                    id="statusConsulta"
                    value="${consulta ? consulta.status : ''}"
                    required
                >

                <button type="submit">
                    ${consulta ? "Atualizar consulta" : "Cadastrar consulta"}
                </button>

                <button type="button" onclick="fecharFormularioConsulta()">
                    Cancelar
                </button>

            </form>
        `;

    })
    .catch(erro => console.log("Erro ao carregar pacientes e médicos:", erro));
}


function fecharFormularioConsulta() {

    document.getElementById("formularioConsulta").innerHTML = "";

}


// ======================================
// CADASTRAR CONSULTA
// ======================================

function cadastrarConsulta(event) {

    event.preventDefault();

    let consulta = {

        pacienteNome: document.getElementById("pacienteNomeConsulta").value,

        medicoNome: document.getElementById("medicoNomeConsulta").value,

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
    .then(res => res.json())
    .then(() => {

        fecharFormularioConsulta();
        listarConsultas();

    })
    .catch(erro => console.log("Erro ao cadastrar consulta:", erro));

}


// ======================================
// EDITAR CONSULTA
// ======================================

function editarConsulta(id) {

    fetch(`${API_URL}/consultas/${id}`)
    .then(res => res.json())
    .then(consulta => {

        mostrarFormularioConsulta(consulta);

    })
    .catch(erro => console.log("Erro ao buscar consulta:", erro));

}


// ======================================
// ATUALIZAR CONSULTA
// ======================================

function atualizarConsulta(event, id) {

    event.preventDefault();

    let consulta = {

        pacienteNome: document.getElementById("pacienteNomeConsulta").value,

        medicoNome: document.getElementById("medicoNomeConsulta").value,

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
    .then(res => res.json())
    .then(() => {

        fecharFormularioConsulta();
        listarConsultas();

    })
    .catch(erro => console.log("Erro ao atualizar consulta:", erro));

}


// ======================================
// EXCLUIR CONSULTA
// ======================================

function excluirConsulta(id) {

    if (confirm("Deseja realmente excluir esta consulta?")) {

        fetch(`${API_URL}/consultas/${id}`, {
            method: "DELETE"
        })
        .then(() => listarConsultas())
        .catch(erro => console.log("Erro ao excluir consulta:", erro));

    }

}


// ======================================
// INICIALIZAÇÃO
// ======================================

document.addEventListener("DOMContentLoaded", function() {
    mostrarSecao("inicio");
});

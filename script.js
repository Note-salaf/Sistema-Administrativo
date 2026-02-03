const usuarios = [
  {
    id: 1,
    nome: "John Doe",
    email: "john@email.com",
    perfil: "Admin",
    status: "ativo"
  },
  {
    id: 2,
    nome: "Jane Smith",
    email: "jane@email.com",
    perfil: "Usuário",
    status: "inativo"
  }
]

const tbody = document.querySelector("#userTableBody")

function renderizarTabela() {
  tbody.innerHTML = ""

  usuarios.forEach((usuario) => {
    const tr = document.createElement("tr")

    tr.innerHTML = `
      <td>${usuario.id}</td>
      <td>${usuario.nome}</td>
      <td>${usuario.email}</td>
      <td>${usuario.perfil}</td>
      <td>
        <span class="status ${usuario.status}">
          ${usuario.status === "ativo" ? "Ativo" : "Inativo"}
        </span>
      </td>
      <td class="actions">
        <button class="btn edit">Editar</button>
        <button class="btn delete">Excluir</button>
      </td>
    `

    tbody.appendChild(tr)
  })
}

renderizarTabela()

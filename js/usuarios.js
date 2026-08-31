import { buscarDados } from "./script2.js"

let url = "https://fakestoreapi.com/users"
let dados = await buscarDados(url)
let tabela = document.querySelector('#tabela-usuarios')

dados.forEach(user => {
    let tr = document.createElement('tr')

    let tdId = document.createElement('td')
    let tdCidade = document.createElement('td')
    let tdNome = document.createElement('td')
    let tdEmail = document.createElement('td')

    tdId.textContent = user.id
    tdCidade.textContent = user.address.city
    tdNome.textContent = user.name.firstname
    tdEmail.textContent = user.email

    tr.appendChild(tdId)
    tr.appendChild(tdCidade)
    tr.appendChild(tdNome)
    tr.appendChild(tdEmail)

    tabela.appendChild(tr)
})
import { buscarDados } from "./script2.js"

let url = "https://fakestoreapi.com/products"
let dados = await buscarDados(url)
let tabela = document.querySelector('#tabela-produtos')

dados.forEach(produto => {
    
    let tr = document.createElement('tr')

    let tdId = document.createElement('td')
    let tdTitulo = document.createElement('td')
    let tdPreco = document.createElement('td')

    tdId.textContent = produto.id
    tdTitulo.textContent = produto.title
    tdPreco.textContent = "R$ " + produto.price

    tr.appendChild(tdId)
    tr.appendChild(tdTitulo)
    tr.appendChild(tdPreco)

    tabela.appendChild(tr)
})
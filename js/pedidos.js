import { buscarDados } from "./script2.js"

let url = "https://fakestoreapi.com/carts"
let dados = await buscarDados(url)
let tabela = document.querySelector('#tabela-pedidos')

dados.forEach(pedido => {
    let tr = document.createElement('tr')

    let tdId = document.createElement('td')
    let tdData = document.createElement('td')
    let tdProd = document.createElement('td')

    tdId.textContent = pedido.id
    tdData.textContent = pedido.date.substring(0, 10) 
    //Pegando o id do primeiro produto dentro do carrinho
    tdProd.textContent = pedido.products.length > 0 ? pedido.products[0].productId : "N/A"

    tr.appendChild(tdId)
    tr.appendChild(tdData)
    tr.appendChild(tdProd)

    tabela.appendChild(tr)
})
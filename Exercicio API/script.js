async function carregarDados() {
    //Carregar 
    let url = 'https://fakestoreapi.com/carts';
    let  respCarts = await fetch(url);
    let dadosCarts = await respCarts.json();
    let linhasCarts = document.querySelectorAll('#tabelaCarrinhos tr');

    for (let i = 0; i < 7; i++) {
        let colunas = linhasCarts[i + 1].children;
        colunas[0].textContent = dadosCarts[i].id;
        colunas[1].textContent = dadosCarts[i].userId;
        colunas[2].textContent = dadosCarts[i].date;
        colunas[3].textContent = JSON.stringify(dadosCarts[i].products);
    }

    //Carregar Usuários
    let url2 = 'https://fakestoreapi.com/users';
    let respUsers = await fetch(url2);
    let dadosUsers = await respUsers.json();
    let linhasUsers = document.querySelectorAll('#tabelaUsuarios tr');

    for (let i = 0; i < 10; i++) {
        let colunas = linhasUsers[i + 1].children;
        colunas[0].textContent = dadosUsers[i].id;
        colunas[1].textContent = dadosUsers[i].name.firstname + ' ' + dadosUsers[i].name.lastname;
        colunas[2].textContent = dadosUsers[i].username;
        colunas[3].textContent = dadosUsers[i].email;
        colunas[4].textContent = dadosUsers[i].address.city;
    }
}

carregarDados();
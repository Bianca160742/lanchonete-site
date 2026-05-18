let total = 0;

function adicionarCarrinho(nome, preco) {

    let lista = document.getElementById("listaCarrinho");

    let item = document.createElement("li");

    item.textContent = nome + " - R$ " + preco;

    lista.appendChild(item);

    total = total + preco;

    document.getElementById("total").textContent = total;
}

function finalizarPedido() {

    alert("Pedido realizado com sucesso!");

}
// isso aqui roda quando clica no botão
function pesquisarProduto() {

    // pega o que a pessoa escreveu
    let produto = document.getElementById("produto").value;

    // se tiver qualquer coisa escrita
    if (produto !== "") {
        document.getElementById("mensagem").innerHTML =
            "Maquiagem indisponível vá no nosso Instagram: <br>@rsbeauty_";
    }   
}
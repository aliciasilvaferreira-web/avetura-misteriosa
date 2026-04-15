const botoes = document.querySelectorAll(".btn-proximo");

botoes.forEach(botao => {
botao.addEventListener("click", function() {

const atual = document.querySelector(".passo.ativo");
atual.classList.remove("ativo");

const proximo = "passo-" + this.getAttribute("data-proximo");
document.getElementById(proximo).classList.add("ativo");

});
});
const slider = document.querySelector("input");
const value = document.querySelector(".value");

// Exibe o valor inicial quando a página carrega
value.textContent = slider.value;

// Atualiza o valor na tela sempre que o usuário arrastar o controle deslizante
slider.oninput = function() {
    value.textContent = this.value;
};
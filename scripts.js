const inputMinimo = document.getElementById("minimo");
const inputMaximo = document.getElementById("maximo");
const botao = document.getElementById("botao-sortear");
const resultado = document.getElementById("resultado");

function sortear() {
    const min = Math.ceil(Number(inputMinimo.value));
    const max = Math.floor(Number(inputMaximo.value));

    
    if (inputMinimo.value === "" || inputMaximo.value === "") {
        mostrarErro("Preencha os dois campos!");
        return;
    }
    if (min > max) {
        mostrarErro("O primeiro número precisa ser menor que o segundo!");
        return;
    }

    const numero = Math.floor(Math.random() * (max - min + 1)) + min;

    resultado.classList.remove("erro");
    resultado.textContent = numero;
}

function mostrarErro(mensagem) {
    resultado.classList.add("erro");
    resultado.textContent = mensagem;
}

botao.addEventListener("click", sortear);


document.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") sortear();
});

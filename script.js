var err = 0;

//preço do combustível
const precoGasolina = 6.69;
const precoEtanol = 5.85;
const precoDiesel = 6.10;

//função
const atualizarValor = () => {
    let tipo = document.getElementById("combustivel").value; //valores do elemento HTML
    let litros = parseFloat(document.getElementById("litros").value);
    let precoPorLitro;
    switch (tipo) {
        case "gasolina":
            precoPorLitro = precoGasolina;
            break;
        case "etanol":
            precoPorLitro = precoEtanol;
            break;
        case "diesel":
            precoPorLitro = precoDiesel;
            break;
        default:
            err++;
            if(err > 1){
                alert("Tipo inválido! Escolha um tipo de combustível antes de calcular o valor");
            }
            return;
    };
    calcularAbastecimento(precoPorLitro, litros); //chamando a função
};

function formatarMoeda(valorTotal){
    valorTotal = valorTotal.toFixed(2);
    document.getElementById("resultado").textContent = `R$ ${valorTotal}`;
}

let tipo = document.getElementById("combustivel"); //elemento HTML
tipo.addEventListener("change", atualizarValor); //evento ao elemento HTML

const calcularAbastecimento = (precoCombustivel, litros) => {
    if(isNaN(litros) || litros < 0){
        err++;
        if(err > 1){
            alert("Digite uma quantidade válida de combustível antes de calcular o valor!");
            litros.value = "";
        }
    }
    else {
        let valorTotal = precoCombustivel * litros;
        formatarMoeda (valorTotal);
    }
};

let litros = document.getElementById("litros");
litros.addEventListener("input", atualizarValor);
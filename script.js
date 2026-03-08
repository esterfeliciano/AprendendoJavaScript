const campoSalario = document.getElementById("salario");
const botaoCalcular = document.getElementById("calcular");
const botaoLimpar = document.getElementById("limpar");
const valorImposto = document.getElementById("ValorDoImposto");
const aliquotaEfetiva = document.getElementById("Aliquota");

const faixas = [
    { limite: 2428.80, aliquota: 0, deducao: 0 },
    { limite: 2826.65 , aliquota: 0.075, deducao: 182.16 },
    { limite: 3751.05, aliquota: 0.15, deducao: 394.16 },
    { limite: 4664.68, aliquota: 0.225, deducao: 675.49 },
    { limite: Infinity, aliquota: 0.275, deducao: 908.73 }
];

function calcularImposto(salario) {
    salario = parseFloat(salario.replace(',', '.'));
    let imposto = 0;

    for (let i = 0; i < faixas.length; i++) {
        if (salario <= faixas[i].limite) {
            imposto = salario * faixas[i].aliquota - faixas[i].deducao;
            break;
        }
    }
    return imposto;
}

function calcularAliquotaEfetiva(salario, imposto) {
    if (salario === 0) return 0;
    return (imposto / salario) * 100;
}

botaoCalcular.addEventListener("click", function() {
    let salario = campoSalario.value;

    if (!salario || isNaN(salario.replace(',', '.'))) {
        alert("Digite um salário válido!");
        return;
    }

    let imposto = calcularImposto(salario);
    let aliquota = calcularAliquotaEfetiva(parseFloat(salario.replace(',', '.')), imposto);

    valorImposto.textContent = "R$ " + imposto.toFixed(2);
    aliquotaEfetiva.textContent = aliquota.toFixed(2) + "%";
});

botaoLimpar.addEventListener("click", function() {
    campoSalario.value = "";
    valorImposto.textContent = "0";
    aliquotaEfetiva.textContent = "0%";
});
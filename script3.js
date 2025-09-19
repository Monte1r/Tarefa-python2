document.getElementById("check-age-btn").addEventListener("click", function () {
  let idade = parseInt(prompt("Digite sua idade:"));
  let result = "";
  if (idade >= 18) {
    result = "Você é maior de idade.";
  } else {
    result = "Você é menor de idade.";
  }
  document.getElementById("age-result").textContent = result;
});

function calcularTotal(preco, quantidade) {
  return preco * quantidade;
}

function formatarNome(nome) {
  return nome.trim().toUpperCase();
}

document.getElementById("calc-total-btn").addEventListener("click", function () {
  let preco = parseFloat(prompt("Digite o preço do produto:"));
  let quantidade = parseInt(prompt("Digite a quantidade:"));
  let total = calcularTotal(preco, quantidade);
  document.getElementById("total-result").textContent =
    "Total da compra: R$ " + total.toFixed(2);
});

document.getElementById("countdown-btn").addEventListener("click", function () {
  let output = "";
  for (let i = 5; i >= 1; i--) {
    output += i + "... ";
  }
  let j = 1;
  while (j <= 3) {
    output += "Extra " + j + "! ";
    j++;
  }
  document.getElementById("countdown-result").textContent = output;
});

document.getElementById("change-text-btn").addEventListener("click", function () {
  document.getElementById("text-target").textContent = "O texto foi alterado dinamicamente!";
});

document.getElementById("toggle-class-btn").addEventListener("click", function () {
  document.getElementById("styled-text").classList.toggle("active");
});

document.getElementById("add-element-btn").addEventListener("click", function () {
  let novoParagrafo = document.createElement("p");
  novoParagrafo.textContent = "Novo elemento adicionado!";
  document.getElementById("element-container").appendChild(novoParagrafo);
});

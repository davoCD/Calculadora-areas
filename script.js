function calcularCuadrado() {
  let lado = document.getElementById("lado").value;
  let area = lado * lado;
  document.getElementById("resCuadrado").innerText = "Área: " + area;
}

function calcularTriangulo() {
  let base = document.getElementById("base").value;
  let altura = document.getElementById("altura").value;
  let area = (base * altura) / 2;
  document.getElementById("resTriangulo").innerText = "Área: " + area;
}

function calcularCirculo() {
  let radio = document.getElementById("radio").value;
  let area = Math.PI * Math.pow(radio, 2);
  document.getElementById("resCirculo").innerText = "Área: " + area.toFixed(2);
}

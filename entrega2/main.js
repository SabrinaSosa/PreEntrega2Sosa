const IVA = 0.22;

function calcularIVA(precios) {
  let subtotal = 0;
  for (let i = 0; i < precios.length; i++) {
    subtotal += precios[i];
  }

  let iva = subtotal * IVA;
  let total = subtotal + iva;

  return {
    subtotal: subtotal,
    iva: iva,
    total: total,
  };
}

function generarCampos() {
  const cantidad = parseInt(document.getElementById("cantidad").value);
  const contenedor = document.getElementById("campos-precios");
  const btnCalcular = document.getElementById("btnCalcular");

  contenedor.innerHTML = "";

  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Ingresa una cantidad válida.");
    return;
  }

  for (let i = 0; i < cantidad; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.placeholder = `Producto ${i + 1}`;
    input.required = true;
    contenedor.appendChild(input);
  }

  btnCalcular.style.display = "inline";
}

function calcular() {
  const inputs = document.querySelectorAll("#campos-precios input");
  const precios = [];

  inputs.forEach((input, index) => {
    let valor = parseFloat(input.value);
    if (isNaN(valor) || valor < 0) {
      alert(`Precio del producto ${index + 1} inválido. Se establecerá en 0.`);
      valor = 0;
    }
    precios.push(valor);
  });

  const resultado = calcularIVA(precios);

  const divResultado = document.getElementById("resultado");
  divResultado.innerHTML = `
    <strong>Resultado del cálculo:</strong><br>
    Subtotal: $${resultado.subtotal.toFixed(2)}<br>
    IVA (22%): $${resultado.iva.toFixed(2)}<br>
    Total: $${resultado.total.toFixed(2)}
  `;
}

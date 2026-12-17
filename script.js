// FUNÇÃO QUE CALCULA E DEVOLVE A ÁREA //
function calcularAreaRetangulo(comprimento,largura) {
  return comprimento * largura;
}


// FUNÇÃO QUE INTERAGE COM O SITE //
function calcular() {
  let comprimento = Number(document.getElementById("comprimento").value);
  let largura = Number(document.getElementById("largura").value);
  
  // CHAMADA DA FUNÇÃO E ARMAZENAMENTO DO RESULTADO //
  let area = calcularAreaRetangulo(comprimento, largura);
  

  // APRESENTAÇÃO DO RESULTADO NO SITE //
  document.getElementById("resultado").textContent = "Área = " + area;
}


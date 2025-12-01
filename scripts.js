//entrada
  const valorJantar = prompt("Valor do Jantar R$: ");
//processamento
  const valorGarcom = Number(valorJantar) * 0.10;
  const valorTotal = Number(valorJantar) + valorGarcom;

//saída
alert("Valor Total: R$ " + valorTotal);
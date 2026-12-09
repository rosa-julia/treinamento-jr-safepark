function calcularDesconto(valorTotal) {
  if (valorTotal <= 0) {
    return 'Erro: valor inválido.';
  }

  let desconto = 0;

  if (valorTotal >= 1000) { //compra minima de 1000 reais para poder receber desconto
    desconto = valorTotal * 0.25;
  } else if (valorTotal >= 500) { //compra minima de 500 reais para poder receber desconto
    desconto = valorTotal * 0.15;
  } else if (valorTotal >= 200) {
    desconto = valorTotal * 0.10;
  } else if (valorTotal >= 100) {
    desconto = valorTotal * 0.05;
  }

  return valorTotal - desconto;
}

console.log(calcularDesconto(1200));
console.log(calcularDesconto(600));

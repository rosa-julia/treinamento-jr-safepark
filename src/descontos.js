export function calcularDesconto(valorTotal, tipoCliente = 'comum') {
  if (valorTotal <= 0) {
    throw new Error('O valor total deve ser maior que zero.');
  }

  let percentual = 0;

  if (tipoCliente === 'vip') {
    percentual = 0.15;
  } else if (valorTotal >= 500) {
    percentual = 0.10;
  } else if (valorTotal >= 200) {
    percentual = 0.05;
  }

  const valorDesconto = Number((valorTotal * percentual).toFixed(2));
  const valorFinal = Number((valorTotal - valorDesconto).toFixed(2));

  return {
    valorOriginal: valorTotal,
    percentualDesconto: `${percentual * 100}%`,
    valorDesconto,
    valorFinal,
  };
}
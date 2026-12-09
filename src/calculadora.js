function calcular(operacao, a, b) {
  if (operacao === 'soma') {
    return a + b;
  } else if (operacao === 'subtracao') {
    return a - b;
  } else if (operacao === 'multiplicacao') {
    return a * b;
  } else if (operacao === 'divisao') {
    if (b === 0) {
      return 'Erro: divisão por zero não é possível.';
    }
    return a / b;
  } else {
    return 'Operação inválida.';
  }
}

console.log(calcular('soma', 10, 5));
console.log(calcular('divisao', 10, 0));     
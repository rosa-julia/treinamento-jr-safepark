export function calcular(operacao, a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Os operandos devem ser numéricos.');
  }

  switch (operacao) {
    case 'soma':
      return a + b;
    case 'subtracao':
      return a - b;
    case 'multiplicacao':
      return a * b;
    case 'divisao':
      if (b === 0) throw new Error('Divisão por zero não é permitida.');
      return a / b;
    default:
      throw new Error(`Operação inválida: ${operacao}`);
  }
}
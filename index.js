import { calcular } from './src/calculadora.js';
import { calcularDesconto } from './src/descontos.js';
import { filtrarProdutos } from './src/produtos.js';
import { consultarCep } from './src/cep.service.js';
import { exportarJson } from './src/exportador.js';

async function main() {
  try {
    const catalogo = [
      { id: 1, nome: 'Baliza Flexível', categoria: 'Sinalização', preco: 180, estoque: 12 },
      { id: 2, nome: 'Lombada Modular', categoria: 'Sinalização', preco: 620, estoque: 4 },
      { id: 3, nome: 'Cone PVC 75cm', categoria: 'Segurança', preco: 55, estoque: 0 },
    ];

    const resultado = {
      calculadora: calcular('multiplicacao', 12, 5),
      desconto: calcularDesconto(620, 'comum'),
      produtosFiltrados: filtrarProdutos(catalogo, { categoria: 'Sinalização', apenasEmEstoque: true }),
      endereco: await consultarCep('71200010'),
    };

    const arquivo = await exportarJson('resultado-etapa2.json', resultado);
    console.log('Concluído! Arquivo gerado em:', arquivo);
  } catch (error) {
    console.error('Erro na execução:', error.message);
  }
}

main();
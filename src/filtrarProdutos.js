function filtrarProdutos(produtos, id, nome, apenasEmEstoque) {
  const resultado = [];

  for (let i = 0; i < produtos.length; i++) {
    const produto = produtos[i];

    let idValido = true;
    if (id) {
      idValido = produto.id === id;
    }

    let nomeValido = true;
    if (nome) {
      nomeValido = produto.nome === nome;
    }

    let estoqueValido = true;
    if (apenasEmEstoque) {
      estoqueValido = produto.estoque > 0;
    }

    if (idValido && nomeValido && estoqueValido) {
      resultado.push(produto);
    }
  }

  return resultado;
}

const catalogo = [
  { id: 1, nome: 'Baliza Flexível', estoque: 10 },
  { id: 2, nome: 'Lombada Modular', estoque: 5 },
  { id: 3, nome: 'Cone PVC 75cm', estoque: 0 },
];

console.log(filtrarProdutos(catalogo, null, 'Lombada', true));
console.log(filtrarProdutos(catalogo, 2, null, false));
console.log(filtrarProdutos(catalogo, null, null, true));
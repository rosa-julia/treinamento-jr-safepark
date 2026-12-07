export function filtrarProdutos(produtos, { categoria, precoMaximo, apenasEmEstoque = false } = {}) {
  return produtos.filter((produto) => {
    const matchCategoria = categoria
      ? produto.categoria.toLowerCase() === categoria.toLowerCase()
      : true;
    const matchPreco = precoMaximo !== undefined
      ? produto.preco <= precoMaximo
      : true;
    const matchEstoque = apenasEmEstoque
      ? produto.estoque > 0
      : true;

    return matchCategoria && matchPreco && matchEstoque;
  });
}
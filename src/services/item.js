// Casos de uso dos itens

/**
 * Cria um objeto de item com nome, preço, quantidade e um método para calcular o subtotal.
 * @param {string} name - O nome do item.
 * @param {number} price - O preço unitário do item.
 * @param {number} quantity - A quantidade de itens.
 * @returns {object} Retorna um objeto que representa o item.
 */
async function createItem(name, price, quantity) {
  return {
    name,
    price,
    quantity,
    // O subtotal é uma função que calcula o preço multiplicado pela quantidade.
    subtotal() {
      return this.price * this.quantity;
    },
  };
}

export default createItem;

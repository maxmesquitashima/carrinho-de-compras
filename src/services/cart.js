//ações que o carrinho vai ter
// Adiciona um item ao carrinho do usuário.
async function addItem(userCart, item) {
  userCart.push(item);
}

// Deleta um item do carrinho do usuário usando o nome do item.
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index !== -1) {
    userCart.splice(index, 1);
  }
}

// Remove um item do carrinho (pode ser uma unidade ou o item inteiro) pelo seu índice.
async function removeItem(userCart, item) {  
  //1.encontrar item
  const indexFound = userCart.findIndex((p) => p.name === item.name)
  
  //2. caso não encontre
  if (indexFound == -1){
    console.log("Item not found");
    return;
  }
  //3. item > 1 subtrair um item
 if(userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
  }
  // 4. Caso o item =  1 deletar o item
  if(userCart[indexFound].quantity == 1) {
    userCart.splice(indexFound, 1);
  }
}

async function displaycart(userCart) {
  console.log("\n Shopee cart list:");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - ${item.price}| ${item.quantity}x | Subtotal = ${item.subtotal()}`,
    );
  });
}

// Calcula o valor total de todos os itens no carrinho do usuário.
async function calculateTotal(userCart) {
  console.log("\nShopee cart TOTAL IS:");
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(`Total: ${result}`);
}

export { addItem, deleteItem, removeItem, displaycart, calculateTotal }

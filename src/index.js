// Importa a função para criar um novo item do serviço correspondente.
import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

// Inicializa o carrinho como um array vazio. Este array irá armazenar os itens adicionados.

const myCart = [];
const myWishList = [];


console.log("Welcome to the Shopee Cart!");

// Cria o primeiro item de forma assíncrona, passando nome, preço e quantidade.
const item1 = await createItem("hotwheels ferrari", 20.99, 1);
// Cria o segundo item.
const item2 = await createItem("hotwheels lamborghini", 39.99, 3);



await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item2);




await cartService.displaycart(myCart);

//await cartService.removeItem(myCart, 1)


//deletei itens do carrinho
//await cartService.deleteItem(myCart, item2.name);
//await cartService.deleteItem(myCart, item1.name);





await cartService.calculateTotal(myCart);
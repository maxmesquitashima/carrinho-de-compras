# Shopee Cart Application

Uma simulação de um carrinho de compras estilo Shopee, desenvolvida em Node.js com foco em modularidade e serviços.

## 🚀 Funcionalidades

A aplicação permite gerenciar um carrinho de compras através das seguintes operações:

*   **Adicionar Item (`addItem`)**: Insere novos produtos no carrinho.
*   **Remover Item (`removeItem`)**: Diminui a quantidade de um item específico no carrinho. Se a quantidade chegar a 1, o item é removido.
*   **Deletar Item (`deleteItem`)**: Remove completamente um produto do carrinho, independentemente da quantidade.
*   **Exibir Carrinho (`displaycart`)**: Lista todos os itens, preços, quantidades e subtotais de forma formatada.
*   **Calcular Total (`calculateTotal`)**: Calcula o valor total somando todos os subtotais do carrinho.

## 🛠️ Tecnologias

*   **Node.js**: Ambiente de execução JavaScript.
*   **ES Modules**: Utilização de `import/export` para organização do código.

## 📁 Estrutura de Arquivos

*   `src/index.js`: Ponto de entrada da aplicação que demonstra o fluxo de uso.
*   `src/services/cart.js`: Contém toda a lógica de manipulação do carrinho.
*   `src/services/item.js`: Define a estrutura e o cálculo de subtotal de cada produto.

## 💻 Como Executar

Certifique-se de ter o Node.js instalado e execute o seguinte comando no terminal:

```bash
node src/index.js
```

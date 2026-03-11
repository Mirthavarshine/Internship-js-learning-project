"use strict";

/*
  MINI PROJECT: Product Order System
  Concepts used:
  - Closure
  - Higher-order functions
  - Function binding
  - setTimeout
  - Promise
  - async/await
  - Error handling
*/

// -------------------------------
// 1️⃣ Product Data
// -------------------------------

const products = [
  { id: 1, name: "Laptop", price: 50000, stock: 5 },
  { id: 2, name: "Mobile", price: 20000, stock: 10 },
  { id: 3, name: "Headphones", price: 2000, stock: 0 },
];

// -------------------------------
// 2️⃣ Closure (Cart Counter)
// -------------------------------

const createCart = () => {
  let totalItems = 0; // private variable (closure)

  return {
    addItem(quantity) {
      totalItems += quantity;
    },
    getTotalItems() {
      return totalItems;
    },
  };
}

const cart = createCart();

// -------------------------------
// 3️⃣ Higher-Order Function
// -------------------------------

function withLogging(fn) {
  return function (...args) {
    console.log("Function called with:", args);
    return fn(...args);
  };
}

// -------------------------------
// 4️⃣ Find Product (Array method)
// -------------------------------

function findProductById(id) {
  return products.find(product => product.id === id);
}

const loggedFindProduct = withLogging(findProductById);

// -------------------------------
// 5️⃣ Async Stock Check (Promise)
// -------------------------------

function checkStock(product, quantity) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!product) {
        reject("Product not found");
      } else if (product.stock >= quantity) {
        resolve("Stock available");
      } else {
        reject("Out of stock");
      }
    }, 1000);
  });
}

// -------------------------------
// 6️⃣ Async Order Placement
// -------------------------------

async function placeOrder(productId, quantity) {
  try {
    const product = loggedFindProduct(productId);

    const stockMessage = await checkStock(product, quantity);
    console.log(stockMessage);

    // reduce stock
    product.stock -= quantity;

    cart.addItem(quantity);

    console.log(`Order placed for ${quantity} ${product.name}`);
    console.log("Total items in cart:", cart.getTotalItems());

  } catch (error) {
    console.log("Error:", error);
  }
}

// -------------------------------
// 7️⃣ Function Binding Example
// -------------------------------

const user = {
  name: "Mirtha",
  greet() {
    console.log(`Hello, ${this.name}`);
  }
};

const greetUser = user.greet.bind(user);

// -------------------------------
// 8️⃣ Run the System
// -------------------------------

greetUser();              // Function binding

placeOrder(1, 2);         // Successful order
placeOrder(3, 1);         // Out of stock
placeOrder(10, 1);        // Product not found
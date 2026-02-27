const products = Array.from({ length: 100 }, (_, index) => {
  const hasExtraInfo = Math.random() > 0.5;

  return {
    id: index + 1,
    basicInfo: {
      name: `Product ${index + 1}`,
      description: `Description for product ${index + 1}`,
      category: ["Electronics", "Clothing", "Home", "Sports"][index % 4],
    },
    pricing: {
      price: Number((Math.random() * 100).toFixed(2)),
      currency: "USD",
      discount:
        Math.random() > 0.7 ? Number((Math.random() * 20).toFixed(2)) : 0,
    },
    inventory: {
      stock: Math.floor(Math.random() * 200),
      warehouse: `WH-${(index % 5) + 1}`,
      status: Math.random() > 0.2 ? "in-stock" : "out-of-stock",
    },
    extraInfo: hasExtraInfo
      ? {
          manufacturer: `Manufacturer ${(index % 10) + 1}`,
          warrantyYears: Math.floor(Math.random() * 5) + 1,
          rating: Number((Math.random() * 5).toFixed(1)),
        }
      : null,
  };
});
//  Count In-Stock Products
const countInStock = (products) => {
  let count = 0;

  for (let i = 0; i < products.length; i++) {
    if (products[i].inventory.status === "in-stock") {
      count++;
    }
  }

  return count;
};

// Get All Product Names
const getProductNames = (products) => {
  let names = [];

  for (let i = 0; i < products.length; i++) {
    names.push(products[i].basicInfo.name);
  }

  return names;
};


// const applyDiscountedPrice = (products) => {
//   return products.map((product) => {
//     const price = product.pricing.price;
//     const discount = product.pricing.discount;
//     const finalPrice = price - discount;

//     return {
//       ...product, // copy original product
//       pricing: {
//         ...product.pricing,
//         finalPrice: finalPrice,
//       },
//     };
//   });
// };

// Find Products With extraInfo === null identify complete or minimal product dataset
const getProductsWithoutExtraInfo = (products) => {
  let result = [];

  for (let i = 0; i < products.length; i++) {
    if (products[i].extraInfo === null) {
      result.push(products[i]);
    }
  }

  return result;
};

//  Calculate Total Stock ,it returns the total number of items in stock.
const getTotalStock = (products) => {
  let total = 0;

  for (let i = 0; i < products.length; i++) {
    total += products[i].inventory.stock;
  }

  return total;
};

// Get Products Above $50
const getProductsAbove50 = (products) => {
  let result = [];

  for (let i = 0; i < products.length; i++) {
    if (products[i].pricing.price > 50) {
      result.push(products[i]);
    }
  }

  return result;
};

// Group Products by Category (reduce)

const groupProductsByCategory = (products) => {
  return products.reduce((group, product) => {
    const category = product.basicInfo.category;

    if (!group[category]) {
      group[category] = [];
    }

    group[category].push(product);

    return group;
  }, {});
};

// Find Average Product Rating
// (filter + reduce)

const getAverageRating = (products) => {
  const ratedProducts = products.filter(
    (product) => product.extraInfo !== null,
  );

  const totalRating = ratedProducts.reduce(
    (sum, product) => sum + product.extraInfo.rating,
    0,
  );

  return ratedProducts.length > 0 ? totalRating / ratedProducts.length : 0;
};

//  Get Low Stock Products (filter)
const getLowStockProducts = (products) => {
  return products.filter((product) => product.inventory.stock < 20);
};

//  Sort Products by Price Descending
// (copy + sort)

const sortProductsByPriceDesc = (products) => {
  return [...products].sort((a, b) => b.pricing.price - a.pricing.price);
};
const validateProduct = (product) => {
  const name = product.basicInfo?.name;

  const price = product.pricing?.price;

  const discount = product.pricing?.discount;

  const stock = product.inventory?.stock;

  const extraInfo = product.extraInfo;

  // name validation
  if (typeof name !== "string" || name.trim() === "") {
    return false;
  }

  // price validation
  if (typeof price !== "number") {
    return false;
  }

  // stock validation
  if (typeof stock !== "number") {
    return false;
  }

  // discount validation
  if (discount > price) {
    return false;
  }

  // rating validation
  if (extraInfo !== null) {
    const rating = extraInfo.rating;

    if (typeof rating !== "number" || rating < 0 || rating > 5) {
      return false;
    }
  }

  return true;
};
// Find  most expensive product per category

// FUNCTION CALLS// Find Most Expensive Product Per Category
const getMostExpensiveProductPerCategory = (products) => {
  return products.reduce((result, product) => {
    const category = product.basicInfo.category;

    // if category not exists OR current product is more expensive
    if (
      !result[category] ||
      product.pricing.price > result[category].pricing.price
    ) {
      result[category] = product;
    }

    return result;
  }, {});
};

// Transform to Inventory Report Format
const getInventoryReport = (products) => {
  return products.map((product) => {
    const price = product.pricing.price;
    const discount = product.pricing.discount;
    const finalPrice = price - discount;

    const stock = product.inventory.stock;

    let stockStatus = "";

    if (stock === 0) {
      stockStatus = "OUT";
    } else if (stock < 20) {
      stockStatus = "LOW";
    } else {
      stockStatus = "OK";
    }

    return {
      productName: product.basicInfo.name,

      stockStatus: stockStatus,

      totalValue: stock * finalPrice,
    };
  });
};
// Search Products by Name
const searchProducts = (products, searchText) => {
  const cleanText = searchText.trim().toLowerCase();

  return products.filter((product) =>
    product.basicInfo.name.toLowerCase().includes(cleanText),
  );
};
// FUNCTION CALLS

const mostExpensiveProducts = getMostExpensiveProductPerCategory(products);

console.log("Most expensive product per category:", mostExpensiveProducts);

const inventoryReport = getInventoryReport(products);

console.log("Inventory Report:", inventoryReport);

const searchResult = searchProducts(products, "product 1");

console.log("Search Result:", searchResult);

const isValidProduct = validateProduct(products[0]);

console.log("Is first product valid:", isValidProduct);

// const discountedProducts = applyDiscountedPrice(products);

const groupedProducts = groupProductsByCategory(products);

const averageRating = getAverageRating(products);

const lowStockProducts = getLowStockProducts(products);

const sortedProducts = sortProductsByPriceDesc(products);

console.log("Discounted Products:", discountedProducts);

console.log("Grouped Products:", groupedProducts);

console.log("Average Rating:", averageRating);

console.log("Low Stock Products:", lowStockProducts);

console.log("Sorted Products:", sortedProducts);

console.log("In-stock count:", countInStock(products));

console.log("Product names:", getProductNames(products));

console.log(
  "Products without extraInfo:",
  getProductsWithoutExtraInfo(products),
);

console.log("Total stock:", getTotalStock(products));

console.log("Products above $50:", getProductsAbove50(products));

// created a counter variables
// let inStockCount = 0;
// let outStockCount = 0;
// //visit everyproduct one by one
// for (i = 0; i < products.length; i++) {
//   if (products[i].inventory.status === "in-stock") {
//     inStockCount++;
//   } else {
//     outStockCount++;
//   }
// }
// console.log("In stock count :", inStockCount);
// console.log("Out stock count :", outStockCount);let productNames = [];

// for (let i = 0; i < products.length; i++) {
//   productNames.push(products[i].basicInfo.name);
// }

// console.log(productNames);
// let productsWithoutExtraInfo = [];

// for (let i = 0; i < products.length; i++) {
//   if (products[i].extraInfo === null) {
//     productsWithoutExtraInfo.push(products[i]);
//   }
// }

// console.log(productsWithoutExtraInfo);
// let productsAbove50 = [];

// for (let i = 0; i < products.length; i++) {
//   if (products[i].pricing.price > 50) {
//     productsAbove50.push(products[i]);
//   }
// }

// console.log(productsAbove50);

// for (let i = 21; i < 25; i++) {
//   console.log(products[i].basicInfo.name);
// }
// console.log(products.length);
// console.log(products[1].id);
// console.log(products[1].basicInfo.name);
// console.log(products[1].basicInfo.description);
// console.log(products[1].basicInfo.category);
// console.log(products[1].pricing.price);
// console.log(products[1].pricing.currency);
// console.log(products[1].pricing.discount);
// console.log(products[1].inventory.stock);
// console.log(products[1].inventory.warehouse);
// console.log(products[1].inventory.status);
// console.log(products[1].extraInfo.warrantyYears);
// console.log(products[1].extraInfo.rating);

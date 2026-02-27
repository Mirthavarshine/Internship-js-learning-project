"use strict";
//data set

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

// level 1 function

// 1. Count In-Stock Products
const countInStock = (products) => {
  let count = 0;

  for (let i = 0; i < products.length; i++) {
    if (products[i].inventory.status === "in-stock") {
      count++;
    }
  }

  return count;
};


// Find Products With extraInfo === null identify complete or minimal product dataset
// 2. Get Product Names 
const getProductNames = (products) => {
  let names = [];

  for (let i = 0; i < products.length; i++) {
    names.push(products[i].basicInfo.name);
  }

  return names;
};

// 3. Products without extraInfo
const getProductsWithoutExtraInfo = (products) => {
  let result = [];

  for (let i = 0; i < products.length; i++) {
    if (products[i].extraInfo === null) {
      result.push(products[i]);
    }
  }

  return result;
}; // 4. Total Stock ,it returns the total number of items in stock.

const getTotalStock = (products) => {
  let total = 0;

  for (let i = 0; i < products.length; i++) {
    total += products[i].inventory.stock;
  }

  return total;
};

// 5. Products above $50
const getProductsAbove50 = (products) => {
  let result = [];

  for (let i = 0; i < products.length; i++) {
    if (products[i].pricing.price > 50) {
      result.push(products[i]);
    }
  }

  return result;
};

// level 2 function

// 6. Apply Discounted Price 
// Take each product
// Calculate final price
// Add finalPrice to product
// Return new array
const applyDiscountedPrice = (products) =>
  products.map((product) => ({
    ...product,
    pricing: {
      ...product.pricing,
      finalPrice: product.pricing.price - product.pricing.discount,
    },
  }));

// 7. Group by Category (grouped the product based on category) convert array into single value 
const groupProductsByCategory = (products) =>
  products.reduce((group, product) => {
    const category = product.basicInfo.category;

    if (!group[category]) group[category] = []; // dynamic property acess (if propertie exits it creates empty array)

    group[category].push(product);

    return group; // reduce needs return value for next iterations 
  }, {});

// 8. Average Rating - finds the average rating only for products that have ratings.
const getAverageRating = (products) => {
  const rated = products.filter((p) => p.extraInfo);

  if (rated.length === 0) return 0;

  const total = rated.reduce((sum, p) => sum + p.extraInfo.rating, 0);

  return total / rated.length;
};

// 9. Low Stock Products
const getLowStockProducts = (products) =>
  products.filter((p) => p.inventory.stock < 20);

// 10. Sort by Price Descending
const sortProductsByPriceDesc = (products) =>
  [...products].sort((a, b) => b.pricing.price - a.pricing.price);

// level 3 function

// 11. Most Expensive Product per Category (converts array object)
const getMostExpensiveProductPerCategory = (products) =>
  products.reduce((result, product) => {
    const category = product.basicInfo.category;

    if (
      !result[category] ||
      product.pricing.price > result[category].pricing.price
    ) {
      result[category] = product;
    }

    return result;
  }, {});

// 12. Inventory Report (create new array of report object)
const getInventoryReport = (products) =>
  products.map((product) => {
    const finalPrice = product.pricing.price - product.pricing.discount;

    const stock = product.inventory.stock;

    let stockStatus = stock === 0 ? "OUT" : stock < 20 ? "LOW" : "OK";

    return {
      productName: product.basicInfo.name,
      stockStatus,
      totalValue: Number((stock * finalPrice).toFixed(2)),
    };
  });

// 13. Search Products ,it return the product who match the search text 
const searchProducts = (products, searchText) => {
  const text = searchText.trim().toLowerCase();

  return products.filter((p) => p.basicInfo.name.toLowerCase().includes(text)); //check partical match of the text string 
};

// 14. Validate Product Accesing propert safely if the parent is undefined 
const validateProduct = (product) => {
  const name = product.basicInfo?.name;
  const price = product.pricing?.price;
  const discount = product.pricing?.discount;
  const stock = product.inventory?.stock;
  const rating = product.extraInfo?.rating;

  if (typeof name !== "string" || name.trim() === "") return false;

  if (typeof price !== "number" || price < 0) return false;

  if (typeof stock !== "number" || stock < 0) return false;

  if (discount > price) return false;

  if (rating !== undefined && (rating < 0 || rating > 5)) return false;

  return true;
};

// level 4 function
// 15. Detect Data Inconsistencies
const detectInconsistencies = (products) =>
  products.filter((product) => {
    const { price, discount } = product.pricing;
    const { stock, status } = product.inventory;
    const rating = product.extraInfo?.rating;

   if (status === "in-stock" && stock === 0) return true;
    if (discount > price) return true;
    if (price < 0) return true;
    if (rating !== undefined && rating > 5) return true;

    return false;

  });

// 16. Analytics Summary
const buildAnalyticsSummary = (products) => {
  const totalProducts = products.length;

  const totalStock = getTotalStock(products);

  const totalInventoryValue = products.reduce(
    (sum, p) =>
      sum + p.inventory.stock * (p.pricing.price - p.pricing.discount),
    0,
  );

  const averagePrice =
    products.reduce((sum, p) => sum + p.pricing.price, 0) / totalProducts;

  const sorted = sortProductsByPriceDesc(products);

  const mostExpensiveProduct = sorted[0];
  const leastExpensiveProduct = sorted[sorted.length - 1];

  const categoryCounts = products.reduce((acc, p) => {
    const cat = p.basicInfo.category;
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  return {
    totalProducts,
    totalStock,
    totalInventoryValue: Number(totalInventoryValue.toFixed(2)),
    averagePrice: Number(averagePrice.toFixed(2)),
    mostExpensiveProduct,
    leastExpensiveProduct,
    categoryCounts,
  };
};

// 17. Remove Duplicates by Name
const removeDuplicatesByName = (products) => {
  const map = new Map();

  for (const product of products) {
    const name = product.basicInfo.name;
    const rating = product.extraInfo?.rating ?? 0;
    const stock = product.inventory.stock;

    if (!map.has(name)) {
      map.set(name, product);
    } else {
      const existing = map.get(name);
      const existingRating = existing.extraInfo?.rating ?? 0;

      if (
        rating > existingRating ||
        (rating === existingRating && stock > existing.inventory.stock)
      ) {
        map.set(name, product);
      }
    }
  }

  return [...map.values()];
};

// 18. Deep Clone
const deepClone = (value) => {
  if (value === null || typeof value !== "object") return value;

  if (Array.isArray(value)) return value.map(deepClone);

  const cloned = {};

  for (const key in value) cloned[key] = deepClone(value[key]);

  return cloned;
};

// Excetution and function

console.log("In-stock count:", countInStock(products));

console.log("Product names:", getProductNames(products));

console.log("Products above $50:", getProductsAbove50(products));

console.log("Grouped:", groupProductsByCategory(products));

console.log("Average rating:", getAverageRating(products));

console.log("Sorted:", sortProductsByPriceDesc(products));

console.log(
  "Most expensive per category:",
  getMostExpensiveProductPerCategory(products),
);

console.log("Inventory report:", getInventoryReport(products));

console.log("Search:", searchProducts(products, "product 1"));

console.log("Analytics summary:", buildAnalyticsSummary(products));

console.log("Deep clone test:", deepClone(products[0]));

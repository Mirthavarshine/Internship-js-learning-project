// const products = Array.from({ length: 100 }, (_, index) => {
//   const hasExtraInfo = Math.random() > 0.5;

//   return {
//     id: index + 1,
//     basicInfo: {
//       name: `Product ${index + 1}`,
//       description: `Description for product ${index + 1}`,
//       category: ["Electronics", "Clothing", "Home", "Sports"][index % 4],
//     },
//     pricing: {
//       price: Number((Math.random() * 100).toFixed(2)),
//       currency: "USD",
//       discount:
//         Math.random() > 0.7 ? Number((Math.random() * 20).toFixed(2)) : 0,
//     },
//     inventory: {
//       stock: Math.floor(Math.random() * 200),
//       warehouse: `WH-${(index % 5) + 1}`,
//       status: Math.random() > 0.2 ? "in-stock" : "out-of-stock",
//     },
//     extraInfo: hasExtraInfo
//       ? {
//           manufacturer: `Manufacturer ${(index % 10) + 1}`,
//           warrantyYears: Math.floor(Math.random() * 5) + 1,
//           rating: Number((Math.random() * 5).toFixed(1)),
//         }
//       : null,
//   };
// });
// //  Count In-Stock Products
// // const countInStock = (products) => {
// //   let count = 0;

// //   for (let i = 0; i < products.length; i++) {
// //     if (products[i].inventory.status === "in-stock") {
// //       count++;
// //     }
// //   }

// //   return count;
// // };
// const count = products.filter(
//   (product) => product.inventory.status === "in-stock",
// ).length;

// return count;

// // Get All Product Names
// const getProductNames = (products) => {
//   let names = [];

//   for (let i = 0; i < products.length; i++) {
//     names.push(products[i].basicInfo.name);
//   }

//   return names;
// };

// // const applyDiscountedPrice = (products) => {
// //   return products.map((product) => {
// //     const price = product.pricing.price;
// //     const discount = product.pricing.discount;
// //     const finalPrice = price - discount;

// //     return {
// //       ...product, // copy original product
// //       pricing: {
// //         ...product.pricing,
// //         finalPrice: finalPrice,
// //       },
// //     };
// //   });
// // };

// // Find Products With extraInfo === null identify complete or minimal product dataset
// const getProductsWithoutExtraInfo = (products) => {
//   let result = [];

//   for (let i = 0; i < products.length; i++) {
//     if (products[i].extraInfo === null) {
//       result.push(products[i]);
//     }
//   }

//   return result;
// };

// //  Calculate Total Stock ,it returns the total number of items in stock.
// const getTotalStock = (products) => {
//   let total = 0;

//   for (let i = 0; i < products.length; i++) {
//     total += products[i].inventory.stock;
//   }

//   return total;
// };

// // Get Products Above $50
// const getProductsAbove50 = (products) => {
//   let result = [];

//   for (let i = 0; i < products.length; i++) {
//     if (products[i].pricing.price > 50) {
//       result.push(products[i]);
//     }
//   }

//   return result;
// };

// // Group Products by Category (reduce)

// const groupProductsByCategory = (products) => {
//   return products.reduce((group, product) => {
//     const category = product.basicInfo.category;

//     if (!group[category]) {
//       group[category] = [];
//     }

//     group[category].push(product);

//     return group;
//   }, {});
// };

// // Find Average Product Rating
// // (filter + reduce)

// const getAverageRating = (products) => {
//   const ratedProducts = products.filter(
//     (product) => product.extraInfo !== null,
//   );

//   const totalRating = ratedProducts.reduce(
//     (sum, product) => sum + product.extraInfo.rating,
//     0,
//   );

//   return ratedProducts.length > 0 ? totalRating / ratedProducts.length : 0;
// };

// //  Get Low Stock Products (filter)
// const getLowStockProducts = (products) => {
//   return products.filter((product) => product.inventory.stock < 20);
// };

// //  Sort Products by Price Descending
// // (copy + sort)

// const sortProductsByPriceDesc = (products) => {
//   return [...products].sort((a, b) => b.pricing.price - a.pricing.price);
// };
// const validateProduct = (product) => {
//   const name = product.basicInfo?.name;

//   const price = product.pricing?.price;

//   const discount = product.pricing?.discount;

//   const stock = product.inventory?.stock;

//   const extraInfo = product.extraInfo;

//   // name validation
//   if (typeof name !== "string" || name.trim() === "") {
//     return false;
//   }

//   // price validation
//   if (typeof price !== "number") {
//     return false;
//   }

//   // stock validation
//   if (typeof stock !== "number") {
//     return false;
//   }

//   // discount validation
//   if (discount > price) {
//     return false;
//   }

//   // rating validation
//   if (extraInfo !== null) {
//     const rating = extraInfo.rating;

//     if (typeof rating !== "number" || rating < 0 || rating > 5) {
//       return false;
//     }
//   }

//   return true;
// };
// // Find  most expensive product per category

// // FUNCTION CALLS// Find Most Expensive Product Per Category
// const getMostExpensiveProductPerCategory = (products) => {
//   return products.reduce((result, product) => {
//     const category = product.basicInfo.category;

//     // if category not exists OR current product is more expensive
//     if (
//       !result[category] ||
//       product.pricing.price > result[category].pricing.price
//     ) {
//       result[category] = product;
//     }

//     return result;
//   }, {});
// };

// // Transform to Inventory Report Format
// const getInventoryReport = (products) => {
//   return products.map((product) => {
//     const price = product.pricing.price;
//     const discount = product.pricing.discount;
//     const finalPrice = price - discount;

//     const stock = product.inventory.stock;

//     let stockStatus = "";

//     if (stock === 0) {
//       stockStatus = "OUT";
//     } else if (stock < 20) {
//       stockStatus = "LOW";
//     } else {
//       stockStatus = "OK";
//     }

//     return {
//       productName: product.basicInfo.name,

//       stockStatus: stockStatus,

//       totalValue: stock * finalPrice,
//     };
//   });
// };
// // Search Products by Name
// const searchProducts = (products, searchText) => {
//   const cleanText = searchText.trim().toLowerCase();

//   return products.filter((product) =>
//     product.basicInfo.name.toLowerCase().includes(cleanText),
//   );
// };
// // FUNCTION CALLS

// const mostExpensiveProducts = getMostExpensiveProductPerCategory(products);

// console.log("Most expensive product per category:", mostExpensiveProducts);

// const inventoryReport = getInventoryReport(products);

// console.log("Inventory Report:", inventoryReport);

// const searchResult = searchProducts(products, "product 1");

// console.log("Search Result:", searchResult);

// const isValidProduct = validateProduct(products[0]);

// console.log("Is first product valid:", isValidProduct);

// // const discountedProducts = applyDiscountedPrice(products);

// const groupedProducts = groupProductsByCategory(products);

// const averageRating = getAverageRating(products);

// const lowStockProducts = getLowStockProducts(products);

// const sortedProducts = sortProductsByPriceDesc(products);

// console.log("Discounted Products:", discountedProducts);

// console.log("Grouped Products:", groupedProducts);

// console.log("Average Rating:", averageRating);

// console.log("Low Stock Products:", lowStockProducts);

// console.log("Sorted Products:", sortedProducts);

// console.log("In-stock count:", countInStock(products));

// console.log("Product names:", getProductNames(products));

// console.log(
//   "Products without extraInfo:",
//   getProductsWithoutExtraInfo(products),
// );

// console.log("Total stock:", getTotalStock(products));

// console.log("Products above $50:", getProductsAbove50(products));

// // created a counter variables
// // let inStockCount = 0;
// // let outStockCount = 0;
// // //visit everyproduct one by one
// // for (i = 0; i < products.length; i++) {
// //   if (products[i].inventory.status === "in-stock") {
// //     inStockCount++;
// //   } else {
// //     outStockCount++;
// //   }
// // }
// // console.log("In stock count :", inStockCount);
// // console.log("Out stock count :", outStockCount);let productNames = [];

// // for (let i = 0; i < products.length; i++) {
// //   productNames.push(products[i].basicInfo.name);
// // }

// // console.log(productNames);
// // let productsWithoutExtraInfo = [];

// // for (let i = 0; i < products.length; i++) {
// //   if (products[i].extraInfo === null) {
// //     productsWithoutExtraInfo.push(products[i]);
// //   }
// // }

// // console.log(productsWithoutExtraInfo);
// // let productsAbove50 = [];

// // for (let i = 0; i < products.length; i++) {
// //   if (products[i].pricing.price > 50) {
// //     productsAbove50.push(products[i]);
// //   }
// // }

// // console.log(productsAbove50);

// // for (let i = 21; i < 25; i++) {
// //   console.log(products[i].basicInfo.name);
// // }
// // console.log(products.length);
// // console.log(products[1].id);
// // console.log(products[1].basicInfo.name);
// // console.log(products[1].basicInfo.description);
// // console.log(products[1].basicInfo.category);
// // console.log(products[1].pricing.price);
// // console.log(products[1].pricing.currency);
// // console.log(products[1].pricing.discount);
// // console.log(products[1].inventory.stock);
// // console.log(products[1].inventory.warehouse);
// // console.log(products[1].inventory.status);
// // console.log(products[1].extraInfo.warrantyYears);
// // console.log(products[1].extraInfo.rating);
"use strict";


  //  DATASET

const rawProducts = Array.from({ length: 100 }, (_, index) => {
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
      discount: Math.random() > 0.7 ? Number((Math.random() * 20).toFixed(2)) : 0,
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

  //  TASK 1 — Count In-Stock Products
  //  Used in: header badge

const countInStock = (products) => {
  let count = 0;
  for (let i = 0; i < products.length; i++) {
    if (products[i].inventory.status === "in-stock") count++;
  }
  return count;
};


  //  TASK 2 — Get All Product Names
  //  Used in: search autocomplete base

const getProductNames = (products) => {
  let names = [];
  for (let i = 0; i < products.length; i++) {
    names.push(products[i].basicInfo.name);
  }
  return names;
};


  //  TASK 3 — Products Without extraInfo
  //  Used in: conditionally hide rating column

const getProductsWithoutExtraInfo = (products) => {
  let result = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].extraInfo === null) result.push(products[i]);
  }
  return result;
};

  //  TASK 4 — Total Stock
  //  Used in: table footer, dashboard card

const getTotalStock = (products) => {
  let total = 0;
  for (let i = 0; i < products.length; i++) {
    total += products[i].inventory.stock;
  }
  return total;
};

  //  TASK 5 — Products Above $50
  //  Used in: HV badge on product name

const getProductsAbove50 = (products) => {
  let result = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].pricing.price > 50) result.push(products[i]);
  }
  return result;
};


  //  TASK 6 — Apply Discounted Price
  //  Used in: price column, inventory value calc

const applyDiscountedPrice = (products) =>
  products.map((product) => ({
    ...product,
    pricing: {
      ...product.pricing,
      finalPrice: Number((product.pricing.price - product.pricing.discount).toFixed(2)),
    },
  }));


  //  TASK 7 — Group by Category
  //  Used in: category tabs filter

const groupProductsByCategory = (products) =>
  products.reduce((group, product) => {
    const category = product.basicInfo.category;
    if (!group[category]) group[category] = [];
    group[category].push(product);
    return group;
  }, {});

/* ════════════════════════════════════════════════
   TASK 8 — Average Rating
   Used in: dashboard avg rating card
════════════════════════════════════════════════ */
const getAverageRating = (products) => {
  const rated = products.filter((p) => p.extraInfo);
  if (rated.length === 0) return 0;
  const total = rated.reduce((sum, p) => sum + p.extraInfo.rating, 0);
  return Number((total / rated.length).toFixed(2));
};

/* ════════════════════════════════════════════════
   TASK 9 — Low Stock Products (stock < 20)
   Used in: LOW badge in table
════════════════════════════════════════════════ */
const getLowStockProducts = (products) =>
  products.filter((p) => p.inventory.stock < 20);

/* ════════════════════════════════════════════════
   TASK 10 — Sort by Price Descending
   Used in: sort dropdown
════════════════════════════════════════════════ */
const sortProductsByPriceDesc = (products) =>
  [...products].sort((a, b) => b.pricing.price - a.pricing.price);

/* ════════════════════════════════════════════════
   TASK 11 — Most Expensive Product Per Category
   Used in: view modal champion callout
════════════════════════════════════════════════ */
const getMostExpensivePerCategory = (products) =>
  products.reduce((result, product) => {
    const category = product.basicInfo.category;
    if (!result[category] || product.pricing.price > result[category].pricing.price) {
      result[category] = product;
    }
    return result;
  }, {});

/* ════════════════════════════════════════════════
   TASK 12 — Inventory Report
   Used in: OK / LOW / OUT status badges in table
════════════════════════════════════════════════ */
const getInventoryReport = (products) =>
  products.map((product) => {
    const finalPrice = product.pricing.finalPrice ?? (product.pricing.price - product.pricing.discount);
    const stock = product.inventory.stock;
    const stockStatus = stock === 0 ? "OUT" : stock < 20 ? "LOW" : "OK";
    return {
      productName: product.basicInfo.name,
      stockStatus,
      totalValue: Number((stock * finalPrice).toFixed(2)),
    };
  });

/* ════════════════════════════════════════════════
   TASK 13 — Search Products (case-insensitive, partial, trimmed)
   Used in: search input box
════════════════════════════════════════════════ */
const searchProducts = (products, searchText) => {
  const text = searchText.trim().toLowerCase();
  return products.filter((p) =>
    p.basicInfo.name.toLowerCase().includes(text)
  );
};

/* ════════════════════════════════════════════════
   TASK 14 — Validate Product
   Used in: form submit (Add & Edit)
════════════════════════════════════════════════ */
const validateProduct = (product) => {
  const name     = product.basicInfo?.name;
  const price    = product.pricing?.price;
  const discount = product.pricing?.discount;
  const stock    = product.inventory?.stock;
  const rating   = product.extraInfo?.rating;

  if (typeof name !== "string" || name.trim() === "") return false;
  if (typeof price !== "number" || price < 0) return false;
  if (typeof stock !== "number" || stock < 0) return false;
  if (discount > price) return false;
  if (rating !== undefined && (rating < 0 || rating > 5)) return false;

  return true;
};

/* ════════════════════════════════════════════════
   TASK 15 — Detect Data Inconsistencies
   Used in: warning banner + inconsistency modal
════════════════════════════════════════════════ */
const detectInconsistencies = (products) =>
  products.filter((product) => {
    const { price, discount } = product.pricing;
    const { stock, status }   = product.inventory;
    const rating = product.extraInfo?.rating;

    if (status === "in-stock" && stock === 0) return true;
    if (discount > price) return true;
    if (price < 0) return true;
    if (rating !== undefined && rating > 5) return true;

    return false;
  });

/* ════════════════════════════════════════════════
   TASK 16 — Analytics Summary
   Used in: all 5 dashboard stat cards
════════════════════════════════════════════════ */
const buildAnalyticsSummary = (products) => {
  const totalProducts = products.length;
  const totalStock    = getTotalStock(products);

  const totalInventoryValue = Number(
    products.reduce(
      (sum, p) => sum + p.inventory.stock * (p.pricing.price - p.pricing.discount),
      0
    ).toFixed(2)
  );

  const averagePrice = Number(
    (products.reduce((sum, p) => sum + p.pricing.price, 0) / totalProducts).toFixed(2)
  );

  const sorted = sortProductsByPriceDesc(products);
  const mostExpensiveProduct  = sorted[0];
  const leastExpensiveProduct = sorted[sorted.length - 1];

  const categoryCounts = products.reduce((acc, p) => {
    const cat = p.basicInfo.category;
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  return {
    totalProducts,
    totalStock,
    totalInventoryValue,
    averagePrice,
    mostExpensiveProduct,
    leastExpensiveProduct,
    categoryCounts,
  };
};

/* ════════════════════════════════════════════════
   TASK 17 — Remove Duplicates by Name
   Used in: page load, before rendering
════════════════════════════════════════════════ */
const removeDuplicatesByName = (products) => {
  const map = new Map();

  for (const product of products) {
    const name   = product.basicInfo.name;
    const rating = product.extraInfo?.rating ?? 0;
    const stock  = product.inventory.stock;

    if (!map.has(name)) {
      map.set(name, product);
    } else {
      const existing       = map.get(name);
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

/* ════════════════════════════════════════════════
   TASK 18 — Deep Clone (no JSON.parse/stringify)
   Used in: edit modal pre-fill (prevents mutation)
════════════════════════════════════════════════ */
const deepClone = (value) => {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(deepClone);
  const cloned = {};
  for (const key in value) cloned[key] = deepClone(value[key]);
  return cloned;
};

/* ════════════════════════════════════════════════
   TASK 19 — Dynamic Query Engine
   Used in: all filter bar options combined
════════════════════════════════════════════════ */
const queryProducts = (products, { minPrice, maxPrice, category, inStockOnly, minRating } = {}) =>
  products.filter((p) => {
    if (minPrice   && p.pricing.price < minPrice) return false;
    if (maxPrice   && p.pricing.price > maxPrice) return false;
    if (category   && category !== "All" && p.basicInfo.category !== category) return false;
    if (inStockOnly && p.inventory.status !== "in-stock") return false;
    if (minRating  && (p.extraInfo?.rating ?? 0) < minRating) return false;
    return true;
  });

/* ════════════════════════════════════════════════
   TASK 20 — Custom Reduce (no built-in .reduce)
   Used in: total inventory value calculation
════════════════════════════════════════════════ */
const myReduce = (array, callback, initialValue) => {
  let accumulator = initialValue;
  for (let i = 0; i < array.length; i++) {
    accumulator = callback(accumulator, array[i], i, array);
  }
  return accumulator;
};

/* ════════════════════════════════════════════════
   APP STATE
════════════════════════════════════════════════ */
let workingProducts  = [];
let displayProducts  = [];
let flaggedIds       = new Set();
let editingId        = null;
let selectedCategory = "All";
let currentPage      = 1;
let mostExpensive    = {};

const PAGE_SIZE = 15;

/* ════════════════════════════════════════════════
   INIT — runs on page load
════════════════════════════════════════════════ */
function init() {
  // Task 18 — deep clone raw data so original is never mutated
  const cloned = deepClone(rawProducts);

  // Task 17 — remove duplicates
  const deduped = removeDuplicatesByName(cloned);

  // Task 6 — compute finalPrice for every product
  workingProducts = applyDiscountedPrice(deduped);

  // Task 15 — detect inconsistencies, store flagged IDs
  const flagged = detectInconsistencies(workingProducts);
  flaggedIds = new Set(flagged.map((p) => p.id));

  if (flagged.length > 0) {
    const banner = document.getElementById("warningBanner");
    banner.classList.remove("hidden");
    document.getElementById("warningText").textContent =
      `${flagged.length} product${flagged.length > 1 ? "s" : ""} have data inconsistencies.`;
  }

  // Task 11 — most expensive per category (for view modal)
  mostExpensive = getMostExpensivePerCategory(workingProducts);

  // Render dashboard, header badges, footer
  renderDashboard();
  updateHeaderBadges();
  updateTableFooter();

  // Initial table render
  displayProducts = workingProducts;
  renderTable();
}

/* ════════════════════════════════════════════════
   DASHBOARD — Task 16 + Task 8
════════════════════════════════════════════════ */
function renderDashboard() {
  const summary   = buildAnalyticsSummary(workingProducts);
  const avgRating = getAverageRating(workingProducts);

  document.getElementById("statTotal").textContent     = summary.totalProducts;
  document.getElementById("statStock").textContent     = summary.totalStock.toLocaleString();
  document.getElementById("statValue").textContent     = "$" + (summary.totalInventoryValue / 1000).toFixed(1) + "k";
  document.getElementById("statAvgPrice").textContent  = "$" + summary.averagePrice;
  document.getElementById("statAvgRating").textContent = avgRating;
}

/* ════════════════════════════════════════════════
   HEADER BADGES — Task 1
════════════════════════════════════════════════ */
function updateHeaderBadges() {
  document.getElementById("hInStock").textContent = countInStock(workingProducts) + " in-stock";
  document.getElementById("hTotal").textContent   = workingProducts.length + " total";
}

/* ════════════════════════════════════════════════
   TABLE FOOTER — Task 4 + Task 20
════════════════════════════════════════════════ */
function updateTableFooter() {
  document.getElementById("footStock").textContent = getTotalStock(workingProducts).toLocaleString();

  // Task 20 — use myReduce for total inventory value
  const totalVal = myReduce(
    workingProducts,
    (sum, p) => sum + p.inventory.stock * p.pricing.finalPrice,
    0
  );
  document.getElementById("footValue").textContent = "$" + totalVal.toFixed(2);
}

/* ════════════════════════════════════════════════
   FILTER PIPELINE — Tasks 13, 19, 10
   Runs every time any filter or search changes
════════════════════════════════════════════════ */
function applyFilters() {
  const searchText  = document.getElementById("searchInput").value;
  const minPrice    = parseFloat(document.getElementById("minPrice").value)  || null;
  const maxPrice    = parseFloat(document.getElementById("maxPrice").value)  || null;
  const minRating   = parseFloat(document.getElementById("minRating").value) || null;
  const inStockOnly = document.getElementById("inStockOnly").checked;
  const sortVal     = document.getElementById("sortSelect").value;

  // Task 13 — search by name
  let result = searchProducts(workingProducts, searchText);

  // Task 19 — query engine (category + price + stock + rating filters)
  result = queryProducts(result, {
    minPrice,
    maxPrice,
    category: selectedCategory,
    inStockOnly,
    minRating,
  });

  // Sort
  if (sortVal === "price-desc") {
    result = [...result].sort((a, b) => b.pricing.finalPrice - a.pricing.finalPrice);
  } else if (sortVal === "price-asc") {
    result = [...result].sort((a, b) => a.pricing.finalPrice - b.pricing.finalPrice);
  } else if (sortVal === "stock-desc") {
    result = [...result].sort((a, b) => b.inventory.stock - a.inventory.stock);
  } else if (sortVal === "rating-desc") {
    result = [...result].sort((a, b) => (b.extraInfo?.rating ?? 0) - (a.extraInfo?.rating ?? 0));
  }

  displayProducts = result;
  currentPage = 1;
  renderTable();
}

/* ════════════════════════════════════════════════
   CATEGORY TAB SELECT — Task 7
════════════════════════════════════════════════ */
function selectCategory(btn) {
  document.querySelectorAll(".cat-tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  selectedCategory = btn.dataset.cat;
  applyFilters();
}

/* ════════════════════════════════════════════════
   RENDER TABLE — Tasks 3, 5, 9, 12
════════════════════════════════════════════════ */
function renderTable() {
  const tbody = document.getElementById("productTable");
  const total = displayProducts.length;
  const pages = Math.ceil(total / PAGE_SIZE);
  const start = (currentPage - 1) * PAGE_SIZE;
  const slice = displayProducts.slice(start, start + PAGE_SIZE);

  // Update table section heading and count
  document.getElementById("tableTitle").textContent =
    selectedCategory === "All" ? "Products" : selectedCategory;
  document.getElementById("tableCount").textContent =
    `Showing ${total === 0 ? 0 : start + 1}–${Math.min(start + PAGE_SIZE, total)} of ${total}`;

  // Empty state
  if (!slice.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="10" class="table-empty">
          <span class="emoji">🔍</span>
          No products match your filters.
        </td>
      </tr>`;
    renderPagination(0, 1);
    return;
  }

  // Task 12 — build inventory report map keyed by product id
  const report    = getInventoryReport(displayProducts);
  const reportMap = {};
  displayProducts.forEach((p, i) => { reportMap[p.id] = report[i]; });

  // Render rows
  tbody.innerHTML = slice.map((p, i) => {
    const sn          = start + i + 1;
    const rep         = reportMap[p.id];
    const isFlagged   = flaggedIds.has(p.id);

    // Task 5 — high value badge
    const isHighValue = p.pricing.price > 50;

    // Task 12 — stock status badge class
    const statusClass =
      rep.stockStatus === "OK"  ? "badge-ok"  :
      rep.stockStatus === "LOW" ? "badge-low" : "badge-out";

    // Task 3 — show rating only if extraInfo exists
    const ratingHtml = p.extraInfo
      ? `<span class="rating-cell">★ ${p.extraInfo.rating}</span>`
      : `<span class="rating-cell no-rating">—</span>`;

    // Task 6 — show finalPrice with strikethrough if discounted
    const priceHtml = p.pricing.discount > 0
      ? `<span class="price-val">$${p.pricing.finalPrice}</span>
         <span class="price-original">$${p.pricing.price}</span>`
      : `<span class="price-val">$${p.pricing.finalPrice}</span>`;

    return `
      <tr class="${isFlagged ? "flagged" : ""}">
        <td class="sn-cell">${sn}</td>
        <td>
          <div class="prod-name">
            ${p.basicInfo.name}
            ${isHighValue ? '<span class="badge badge-hv">HV</span>' : ""}
          </div>
          <div class="prod-cat">${p.inventory.warehouse}</div>
        </td>
        <td class="desc-cell">${p.basicInfo.description}</td>
        <td><span class="badge badge-cat">${p.basicInfo.category}</span></td>
        <td>${priceHtml}</td>
        <td style="font-family:'IBM Plex Mono',monospace;font-size:0.82rem">
          ${p.inventory.stock}
        </td>
        <td><span class="badge ${statusClass}">${rep.stockStatus}</span></td>
        <td>${ratingHtml}</td>
        <td style="font-family:'IBM Plex Mono',monospace;font-size:0.75rem;color:var(--text3)">
          ${p.inventory.warehouse}
        </td>
        <td>
          <div class="action-cell">
            <button class="icon-btn view" title="View"   onclick="openViewModal(${p.id})">👁</button>
            <button class="icon-btn edit" title="Edit"   onclick="openEditModal(${p.id})">✏️</button>
            <button class="icon-btn del"  title="Delete" onclick="openDeleteModal(${p.id}, '${p.basicInfo.name.replace(/'/g, "\\'")}')">🗑</button>
          </div>
        </td>
      </tr>`;
  }).join("");

  renderPagination(total, pages);
}

/* ════════════════════════════════════════════════
   PAGINATION
════════════════════════════════════════════════ */
function renderPagination(total, pages) {
  document.getElementById("pageInfo").textContent =
    `Page ${currentPage} of ${Math.max(pages, 1)}`;

  const pb      = document.getElementById("pageBtns");
  const maxShow = 7;
  let   start   = Math.max(1, currentPage - 3);
  let   end     = Math.min(pages, start + maxShow - 1);

  if (end - start < maxShow - 1) start = Math.max(1, end - maxShow + 1);

  let html = `<button class="page-btn" onclick="goPage(${currentPage - 1})" ${currentPage === 1 ? "disabled" : ""}>‹</button>`;

  for (let i = start; i <= end; i++) {
    html += `<button class="page-btn ${i === currentPage ? "active" : ""}" onclick="goPage(${i})">${i}</button>`;
  }

  html += `<button class="page-btn" onclick="goPage(${currentPage + 1})" ${currentPage >= pages ? "disabled" : ""}>›</button>`;
  pb.innerHTML = html;
}

function goPage(p) {
  const pages = Math.ceil(displayProducts.length / PAGE_SIZE);
  if (p < 1 || p > pages) return;
  currentPage = p;
  renderTable();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ════════════════════════════════════════════════
   VIEW MODAL — Task 11
════════════════════════════════════════════════ */
function openViewModal(id) {
  const p = workingProducts.find((x) => x.id === id);
  if (!p) return;

  const champion   = mostExpensive[p.basicInfo.category];
  const isChampion = champion?.id === p.id;

  document.getElementById("viewTitle").textContent = p.basicInfo.name;
  document.getElementById("viewContent").innerHTML = `
    <div class="view-desc">${p.basicInfo.description}</div>
    <div class="view-grid">
      <div class="view-item">
        <div class="vkey">Final Price</div>
        <div class="vval green">$${p.pricing.finalPrice}</div>
      </div>
      <div class="view-item">
        <div class="vkey">Original Price</div>
        <div class="vval">$${p.pricing.price}</div>
      </div>
      <div class="view-item">
        <div class="vkey">Discount</div>
        <div class="vval yellow">$${p.pricing.discount}</div>
      </div>
      <div class="view-item">
        <div class="vkey">Stock</div>
        <div class="vval blue">${p.inventory.stock} units</div>
      </div>
      <div class="view-item">
        <div class="vkey">Status</div>
        <div class="vval ${p.inventory.status === "in-stock" ? "green" : ""}">
          ${p.inventory.status}
        </div>
      </div>
      <div class="view-item">
        <div class="vkey">Warehouse</div>
        <div class="vval">${p.inventory.warehouse}</div>
      </div>
      <div class="view-item">
        <div class="vkey">Category</div>
        <div class="vval accent">${p.basicInfo.category}</div>
      </div>
      <div class="view-item">
        <div class="vkey">Rating</div>
        <div class="vval yellow">
          ${p.extraInfo ? "★ " + p.extraInfo.rating : "—"}
        </div>
      </div>
      ${p.extraInfo ? `
      <div class="view-item">
        <div class="vkey">Manufacturer</div>
        <div class="vval">${p.extraInfo.manufacturer}</div>
      </div>
      <div class="view-item">
        <div class="vkey">Warranty</div>
        <div class="vval">${p.extraInfo.warrantyYears} yr${p.extraInfo.warrantyYears > 1 ? "s" : ""}</div>
      </div>` : ""}
    </div>
    ${isChampion ? `
    <div class="cat-champion">
      <div class="cc-label">🏆 Most Expensive in ${p.basicInfo.category}</div>
      <div class="cc-val">This is the highest-priced product in its category.</div>
    </div>` : ""}
  `;

  openModal("viewOverlay");
}

/* ════════════════════════════════════════════════
   ADD MODAL
════════════════════════════════════════════════ */
function openAddModal() {
  editingId = null;
  clearForm();
  document.getElementById("formTitle").textContent     = "Add New Product";
  document.getElementById("formSubmitBtn").textContent = "Add Product";
  openModal("formOverlay");
}

/* ════════════════════════════════════════════════
   EDIT MODAL — Task 18 (deep clone prevents mutation)
════════════════════════════════════════════════ */
function openEditModal(id) {
  const p = workingProducts.find((x) => x.id === id);
  if (!p) return;

  editingId = id;

  // Task 18 — deep clone so form edits don't touch the array
  const clone = deepClone(p);

  document.getElementById("formTitle").textContent     = "Edit Product";
  document.getElementById("formSubmitBtn").textContent = "Save Changes";
  clearFormErrors();

  document.getElementById("f-name").value         = clone.basicInfo.name;
  document.getElementById("f-desc").value         = clone.basicInfo.description;
  document.getElementById("f-price").value        = clone.pricing.price;
  document.getElementById("f-discount").value     = clone.pricing.discount;
  document.getElementById("f-stock").value        = clone.inventory.stock;
  document.getElementById("f-category").value     = clone.basicInfo.category;
  document.getElementById("f-warehouse").value    = clone.inventory.warehouse;
  document.getElementById("f-status").value       = clone.inventory.status;
  document.getElementById("f-rating").value       = clone.extraInfo?.rating ?? "";
  document.getElementById("f-manufacturer").value = clone.extraInfo?.manufacturer ?? "";
  document.getElementById("f-warranty").value     = clone.extraInfo?.warrantyYears ?? "";

  openModal("formOverlay");
}

/* ════════════════════════════════════════════════
   SUBMIT FORM — Task 14 (validate before save)
════════════════════════════════════════════════ */
function submitForm() {
  clearFormErrors();

  const name      = document.getElementById("f-name").value.trim();
  const desc      = document.getElementById("f-desc").value.trim();
  const price     = parseFloat(document.getElementById("f-price").value);
  const discount  = parseFloat(document.getElementById("f-discount").value) || 0;
  const stock     = parseInt(document.getElementById("f-stock").value);
  const category  = document.getElementById("f-category").value;
  const warehouse = document.getElementById("f-warehouse").value;
  const status    = document.getElementById("f-status").value;
  const ratingRaw = document.getElementById("f-rating").value;
  const mfg       = document.getElementById("f-manufacturer").value.trim();
  const warranty  = parseInt(document.getElementById("f-warranty").value) || null;
  const rating    = ratingRaw !== "" ? parseFloat(ratingRaw) : undefined;

  // Task 14 — run validation
  let valid = true;
  if (!name)                        { setFieldError("fg-name", true);     valid = false; }
  if (isNaN(price) || price < 0)    { setFieldError("fg-price", true);    valid = false; }
  if (isNaN(stock) || stock < 0)    { setFieldError("fg-stock", true);    valid = false; }
  if (discount > price)             { setFieldError("fg-discount", true);  valid = false; }
  if (rating !== undefined && (rating < 0 || rating > 5)) { setFieldError("fg-rating", true); valid = false; }
  if (!valid) return;

  if (editingId !== null) {
    // UPDATE — find and replace product in array
    const idx = workingProducts.findIndex((p) => p.id === editingId);
    if (idx === -1) return;

    workingProducts[idx] = {
      ...workingProducts[idx],
      basicInfo: { ...workingProducts[idx].basicInfo, name, description: desc, category },
      pricing:   {
        ...workingProducts[idx].pricing,
        price,
        discount,
        finalPrice: Number((price - discount).toFixed(2)),
      },
      inventory: { ...workingProducts[idx].inventory, stock, warehouse, status },
      extraInfo:
        mfg || rating !== undefined
          ? { manufacturer: mfg, warrantyYears: warranty, rating: rating ?? 0 }
          : null,
    };

    showToast(`✅ "${name}" updated!`, "success");
  } else {
    // CREATE — build new product and add to front of array
    const newId = Math.max(...workingProducts.map((p) => p.id)) + 1;

    const newProduct = {
      id: newId,
      basicInfo:  { name, description: desc, category },
      pricing:    { price, currency: "USD", discount, finalPrice: Number((price - discount).toFixed(2)) },
      inventory:  { stock, warehouse, status },
      extraInfo:
        mfg || rating !== undefined
          ? { manufacturer: mfg, warrantyYears: warranty, rating: rating ?? 0 }
          : null,
    };

    workingProducts.unshift(newProduct);
    showToast(`✅ "${name}" added!`, "success");
  }

  closeModal("formOverlay");

  // Refresh everything
  mostExpensive = getMostExpensivePerCategory(workingProducts);
  applyFilters();
  renderDashboard();
  updateHeaderBadges();
  updateTableFooter();
}

/* ════════════════════════════════════════════════
   DELETE MODAL
════════════════════════════════════════════════ */
function openDeleteModal(id, name) {
  document.getElementById("deleteProductName").textContent = name;
  document.getElementById("confirmDeleteBtn").onclick = () => deleteProduct(id, name);
  openModal("deleteOverlay");
}

function deleteProduct(id, name) {
  workingProducts = workingProducts.filter((p) => p.id !== id);
  flaggedIds.delete(id);

  closeModal("deleteOverlay");
  showToast(`🗑 "${name}" deleted.`, "info");

  // Refresh everything
  mostExpensive = getMostExpensivePerCategory(workingProducts);
  applyFilters();
  renderDashboard();
  updateHeaderBadges();
  updateTableFooter();
}

/* ════════════════════════════════════════════════
   INCONSISTENCY MODAL — Task 15
════════════════════════════════════════════════ */
function openInconsistencyModal() {
  const flagged = detectInconsistencies(workingProducts);

  document.getElementById("inconList").innerHTML = flagged.map((p) => {
    const issues = [];
    if (p.inventory.status === "in-stock" && p.inventory.stock === 0) issues.push("In-stock but 0 units");
    if (p.pricing.discount > p.pricing.price)  issues.push("Discount exceeds price");
    if (p.pricing.price < 0)                   issues.push("Negative price");
    if (p.extraInfo?.rating > 5)               issues.push("Rating > 5");

    return `
      <div class="incon-item">
        <div class="in-name">
          ${p.basicInfo.name}
          <span style="color:var(--text3);font-size:0.72rem">#${p.id}</span>
        </div>
        <div class="in-issues">
          ${issues.map((i) => `<span class="in-tag">${i}</span>`).join("")}
        </div>
      </div>`;
  }).join("") || `<p style="color:var(--text3);font-size:0.85rem;padding:12px">No issues found.</p>`;

  openModal("inconOverlay");
}

/* ════════════════════════════════════════════════
   MODAL HELPERS
════════════════════════════════════════════════ */
function openModal(id)  { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

// Close modal when clicking backdrop
document.querySelectorAll(".overlay").forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("open");
  });
});

/* ════════════════════════════════════════════════
   FORM HELPERS
════════════════════════════════════════════════ */
function clearForm() {
  ["f-name", "f-desc", "f-price", "f-discount", "f-stock",
   "f-rating", "f-manufacturer", "f-warranty"].forEach((id) => {
    document.getElementById(id).value = "";
  });
  document.getElementById("f-category").value  = "Electronics";
  document.getElementById("f-warehouse").value = "WH-1";
  document.getElementById("f-status").value    = "in-stock";
  clearFormErrors();
}

function clearFormErrors() {
  ["fg-name", "fg-price", "fg-discount", "fg-stock"].forEach((id) => {
    setFieldError(id, false);
  });
}

function setFieldError(groupId, state) {
  document.getElementById(groupId)?.classList.toggle("has-error", state);
}

/* ════════════════════════════════════════════════
   TOAST NOTIFICATIONS
════════════════════════════════════════════════ */
function showToast(msg, type = "success") {
  const zone  = document.getElementById("toastZone");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  zone.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/* ════════════════════════════════════════════════
   START APP
════════════════════════════════════════════════ */
init();
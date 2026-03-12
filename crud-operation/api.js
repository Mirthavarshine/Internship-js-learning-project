/**
 * api.js — Data Layer
 * ════════════════════════════════════════════════════════
 * ALL fetch() calls live here. No DOM manipulation.
 * Other files import functions from this file.
 *
 * Base URL: https://dummyjson.com/products
 * ════════════════════════════════════════════════════════
 */

const API_BASE = 'https://dummyjson.com/products';

/**
 * fetchProducts()
 * GET /products?limit=100
 * Returns an array of product objects.
 */
async function fetchProducts() {
  const response = await fetch(`${API_BASE}?limit=100`);

  // If server returned an error status (4xx, 5xx), throw
  if (!response.ok) {
    throw new Error(`Failed to load products (${response.status})`);
  }

  const data = await response.json();
  return data.products; // DummyJSON wraps products in { products: [...] }
}

/**
 * fetchProductById(id)
 * GET /products/{id}
 * Returns a single product object.
 */
async function fetchProductById(id) {
  const response = await fetch(`${API_BASE}/${id}`);

  if (!response.ok) {
    throw new Error(`Product not found (${response.status})`);
  }

  return await response.json();
}

/**
 * createProduct(productData)
 * POST /products/add
 * Sends new product data, returns the created product.
 *
 * @param {Object} productData - { title, description, price, stock, category, brand }
 */
async function createProduct(productData) {
  const response = await fetch(`${API_BASE}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    throw new Error(`Failed to create product (${response.status})`);
  }

  return await response.json();
}

/**
 * updateProduct(id, productData)
 * PUT /products/{id}
 * Sends updated fields, returns the updated product.
 *
 * @param {number} id - Product ID
 * @param {Object} productData - Fields to update
 */
async function updateProduct(id, productData) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    throw new Error(`Failed to update product (${response.status})`);
  }

  return await response.json();
}

/**
 * deleteProduct(id)
 * DELETE /products/{id}
 * Returns confirmation object with isDeleted: true
 *
 * @param {number} id - Product ID
 */
async function deleteProduct(id) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Failed to delete product (${response.status})`);
  }

  return await response.json();
}

/**
 * searchProducts(query)
 * GET /products/search?q=query
 * Returns array of matching products.
 *
 * @param {string} query - Search keyword
 */
async function searchProducts(query) {
  const response = await fetch(
    `${API_BASE}/search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error(`Search failed (${response.status})`);
  }

  const data = await response.json();
  return data.products;
}